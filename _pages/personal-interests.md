---
layout: archive
title: "Personal Interests"
subtitle: "Getting away from the lab"
permalink: /personal-interests/
author_profile: true
# Photo collage in justified rows: every photo keeps its aspect ratio (w × h of the
# displayed image) and rows fill the width, so order sets the rows. coords may be empty.
# Images are resized copies in images/personal_interests/web/ (~1800px long edge).
interests: [biking, hiking, camping, running, traveling, weightlifting, ultimate frisbee, iowa football]
photos:
  - {file: kyoto.jpg,             w: 4, h: 3, activity: Traveling Japan,               place: "Kyoto, Japan",           coords: "34.99°N 135.78°E"}
  - {file: via_ferrata.jpg,       w: 3, h: 4, activity: Via ferrata,                   place: "Ouray, CO",              coords: "38.02°N 107.67°W"}
  - {file: skydiving.jpg,         w: 1440, h: 1085, activity: Skydiving,               place: "Newport, RI",            coords: "41.49°N 71.31°W"}
  - {file: race.jpg,              w: 2138, h: 2629, activity: Cambridge Half Marathon, place: "Cambridge, MA",          coords: "42.37°N 71.11°W"}
  - {file: iowa_game.jpg,         w: 4, h: 3, activity: Cheering on the Hawkeyes, place: "Piscataway, NJ",  coords: "40.51°N 74.46°W"}
  - {file: matterhorn.jpg,        w: 3, h: 4, activity: Traveling Europe,              place: "Zermatt, Switzerland",   coords: "46.02°N 7.75°E"}
  - {file: biking.jpg,            w: 4, h: 3, activity: Bike ride to Provincetown,     place: "Cape Cod, MA",           coords: "42.05°N 70.19°W"}
  - {file: backpacking_self.jpg,  w: 1137, h: 1800, activity: Backpacking,             place: "San Isabel NF, CO", coords: "38.0°N 105.6°W"}
  - {file: snowshoeing.jpg,       w: 1, h: 1, activity: Snowshoeing,                   place: "Duluth, MN",             coords: "46.79°N 92.10°W"}
  - {file: backpacking_group.jpg, w: 4, h: 3, activity: Backpacking the Four Pass Loop, place: "Maroon Bells, CO",      coords: "39.10°N 106.94°W"}
  - {file: sailing.jpg,           w: 4, h: 3, activity: Sailing on the Charles,        place: "Cambridge, MA",          coords: "42.36°N 71.09°W"}
---

{% include base_path %}

When I'm not working, I like to spend time outdoors biking, hiking, and camping.
I also enjoy weightlifting, playing ultimate frisbee, and watching Iowa football.

<ul class="interest-tags" aria-label="Interests">
  {% for t in page.interests %}<li>{{ t }}</li>{% endfor %}
</ul>

<div class="gallery">
  {% for p in page.photos %}
  {% assign ar = p.w | times: 1.0 | divided_by: p.h | round: 3 %}
  <figure class="gallery__tile" style="--ar: {{ ar }}; aspect-ratio: {{ p.w }} / {{ p.h }}">
    <button class="gallery__open" type="button" aria-label="View larger: {{ p.activity }}, {{ p.place }}">
      <img src="{{ base_path }}/images/personal_interests/web/{{ p.file }}" alt="{{ p.activity }}, {{ p.place }}" loading="lazy">
    </button>
    {% if p.coords != "" %}<span class="gallery__coords" aria-hidden="true">{{ p.coords }}</span>{% endif %}
    <figcaption class="gallery__cap">
      <span class="gallery__place">{{ p.place }}</span>
      <span class="gallery__activity">{{ p.activity }}</span>
    </figcaption>
  </figure>
  {% endfor %}
</div>

<dialog class="lightbox" aria-label="Photo viewer">
  <button class="lightbox__close" type="button" aria-label="Close"><i class="fas fa-times" aria-hidden="true"></i></button>
  <button class="lightbox__nav lightbox__nav--prev" type="button" aria-label="Previous photo"><i class="fas fa-chevron-left" aria-hidden="true"></i></button>
  <figure class="lightbox__fig">
    <img alt="">
    <figcaption class="lightbox__cap"></figcaption>
  </figure>
  <button class="lightbox__nav lightbox__nav--next" type="button" aria-label="Next photo"><i class="fas fa-chevron-right" aria-hidden="true"></i></button>
</dialog>
