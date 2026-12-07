---
layout: archive
title: "CommLab"
subtitle: "Technical communication resources for MIT AeroAstro."
permalink: /commlab/
author_profile: true
---

As an [AeroAstro Communication Lab](https://mitcommlab.mit.edu/aeroastro/) fellow, I developed material to help students in our department with various aspects of technical communication, including CommKit articles and blog posts, which are catalogued here.

<div class="tl-list">
{% assign years = site.data.commlab | group_by_exp: "e", "e.date | date: '%Y'" %}
{% for y in years %}
  <section class="tl">
    <h2 class="tl__label">{{ y.name }}</h2>
    <div class="tl__items">
      {% for e in y.items %}
      <article class="tl__entry entry">
        <p class="entry__kicker">{{ e.date | date: "%b %-d" }} &middot; {% if e.type == "commkit" %}CommKit article{% else %}blog post{% endif %}</p>
        <h3 class="entry__title"><a href="{{ e.link }}" target="_blank" rel="noopener">{{ e.title }}<i class="fas fa-arrow-right entry__arrow" aria-hidden="true"></i></a></h3>
        <p class="entry__text">{{ e.summary }}</p>
        <p class="entry__meta entry__meta--mono">{{ e.read_time }} min read</p>
      </article>
      {% endfor %}
    </div>
  </section>
{% endfor %}
</div>
