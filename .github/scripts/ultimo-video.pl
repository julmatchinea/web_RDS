#!/usr/bin/env perl
# Pone en Inicio el último video del canal de YouTube de RDS y lo agrega a Mensajes.
# Lo ejecuta .github/workflows/ultimo-video.yml (o a mano: perl .github/scripts/ultimo-video.pl).
# Solo modifica assets/js/data.js: homeVideo y, si el video no estaba, una línea nueva al inicio de messages.
use strict;
use warnings;
use utf8;
use open qw(:std :encoding(UTF-8));

my $CHANNEL  = "UCaggG_1K_uLRgpx5SzU4JSQ";   # Iglesia Rosa De Saron A/D (@IglesiaRDS_AD)
my $DATA     = "assets/js/data.js";
my $MIN_SECS = 20 * 60;                        # ignora clips cortos: solo videos de 20 min o más

sub fetch {
  my ($url) = @_;
  # La cookie de consentimiento evita que YouTube devuelva su página de "antes de continuar"
  # (sin ella, desde GitHub no se veía la duración del video)
  my $out = `curl -sL --max-time 30 -H "Accept-Language: es-US,es;q=0.9" -b "SOCS=CAI; CONSENT=YES+1" -A "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36" "$url"`;
  utf8::decode($out);
  return $out;
}
sub unent {
  my ($s) = @_;
  $s =~ s/&amp;/&/g; $s =~ s/&quot;/"/g; $s =~ s/&#39;|&apos;/'/g; $s =~ s/&lt;/</g; $s =~ s/&gt;/>/g;
  return $s;
}
sub hms {
  my ($t) = @_;
  return sprintf("%d:%02d:%02d", int($t / 3600), int($t % 3600 / 60), $t % 60) if $t >= 3600;
  return sprintf("%d:%02d", int($t / 60), $t % 60);
}

# 1. Videos recientes del canal (RSS público, sin clave)
my $rss = fetch("https://www.youtube.com/feeds/videos.xml?channel_id=$CHANNEL");
my @entries;
while ($rss =~ m{<entry>(.*?)</entry>}gs) {
  my $e = $1;
  my ($id)    = $e =~ m{<yt:videoId>([^<]+)};
  my ($title) = $e =~ m{<title>([^<]*)};
  my ($pub)   = $e =~ m{<published>([^<]+)};
  my ($link)  = $e =~ m{<link rel="alternate" href="([^"]+)"};
  next unless $id;
  next if ($link // "") =~ m{/shorts/};          # los Shorts no van en Inicio
  push @entries, { id => $id, title => unent($title // ""), pub => $pub // "" };
}
die "No se pudo leer el canal de YouTube\n" unless @entries;

# 2. El más reciente que ya terminó (no en vivo ni programado) y dura 20 min o más
my $pick;
for my $e (@entries[0 .. ($#entries < 5 ? $#entries : 5)]) {
  my $page = fetch("https://www.youtube.com/watch?v=$e->{id}");
  if ($page =~ /"isUpcoming":true|"isLiveNow":true|"isLive":true/) { print "Saltado (en vivo o programado): $e->{title}\n"; next; }
  my ($secs) = $page =~ /"lengthSeconds":"(\d+)"/;
  ($secs) = map { int($_ / 1000) } $page =~ /"approxDurationMs":"(\d+)"/ unless $secs;
  if (defined $secs && $secs > 0 && $secs < $MIN_SECS) { print "Saltado (corto): $e->{title}\n"; next; }
  $e->{secs} = $secs if $secs;
  print "Elegido: $e->{title} · ", ($secs ? hms($secs) : "duración desconocida"), "\n";
  $pick = $e;
  last;
}
die "No hay un video que cumpla las condiciones\n" unless $pick;

open my $fh, "<", $DATA or die "No se pudo abrir $DATA\n";
my $js = do { local $/; <$fh> };
close $fh;

my ($current) = $js =~ /homeVideo:\s*\{\s*id:\s*"([^"]+)"/ or die "No se encontró homeVideo en $DATA\n";
if ($current eq $pick->{id}) { print "Sin cambios: Inicio ya muestra $current\n"; exit 0; }

# 3. Título y predicador a partir del título de YouTube
my $title = $pick->{title};
my $speaker = "Iglesia RDS";
# Separadores que usa el canal entre el título y el predicador: " | ", " l ", " // ", " - "
if ($title =~ /^(.*?)\s+(?:\||l|\/\/|[-–])\s+((?:Pastor|Pastora|Pr\.|Rev|Dr|Evangelista|Profeta|Apóstol|Hno|Hna)\b.*)$/) {
  ($title, $speaker) = ($1, $2);
}
$title =~ s/_/ · /g;
$title =~ s/\s*[-–]\s*[A-Za-z]{3}\/\d{1,2}\/\d{4}\s*$//;   # quita " - Nov/29/2026" al final
s/\s+/ /g, s/^\s+|\s+$//g for $title, $speaker;
my @mes = qw(enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre);
if ($title eq "" || $title =~ m{^\d{1,2}/\d{1,2}/\d{4}$}) {      # títulos que son solo una fecha
  my ($y, $m, $d, $h) = $pick->{pub} =~ /^(\d+)-(\d+)-(\d+)T(\d+)/;
  if ($title =~ m{^(\d{1,2})/(\d{1,2})/\d{4}$}) { ($m, $d) = ($1, $2); }
  $title = "Servicio · " . int($d) . " de " . $mes[$m - 1];
}
(my $t_js = $title)   =~ s/(["\\])/\\$1/g;
(my $s_js = $speaker) =~ s/(["\\])/\\$1/g;
my $dur = $pick->{secs} ? hms($pick->{secs}) : "";

# 4. Actualizar data.js
my $preview = $pick->{secs} ? ($pick->{secs} > 6000 ? 1500 : int($pick->{secs} / 4)) : 1500;
$js =~ s/homeVideo:\s*\{\s*id:\s*"[^"]+",\s*preview:\s*\d+\s*\}/homeVideo: { id: "$pick->{id}", preview: $preview }/
  or die "No se pudo actualizar homeVideo\n";
unless ($js =~ /^    \{ id: "\Q$pick->{id}\E"/m) {   # si ya está en la lista de Mensajes, no se repite
  my $line = qq(    { id: "$pick->{id}", title: "$t_js", speaker: "$s_js", dur: "$dur", tags: ["Servicios"] },\n);
  $js =~ s/(\n  messages: \[\n)/$1$line/ or die "No se encontró la lista messages\n";
}
open $fh, ">", $DATA or die;
print $fh $js;
close $fh;
print "Inicio ahora muestra: $title ($pick->{id}) · $speaker · $dur\n";
