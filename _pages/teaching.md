---
layout: archive
title: "Teaching"
subtitle: "Courses, guest lectures, and student mentorship."
permalink: /teaching/
author_profile: true
---

<div class="tl-list">
{% for inst in site.data.teaching %}
  <section class="tl tl--wide">
    <h2 class="tl__label">{{ inst.short }}<span class="tl__sub">{{ inst.name }}<br>{{ inst.location }}</span></h2>
    <div class="tl__items">
      {% for item in inst.items %}
      <article class="tl__entry entry">
        {% if item.code %}<p class="entry__kicker">{{ item.code }}</p>{% endif %}
        <h3 class="entry__title">{{ item.title }}</h3>
        <p class="entry__meta"><span class="tl__badge">{{ item.role }}</span>{% if item.when %} {{ item.when }}{% endif %}</p>
        {% if item.people %}
        <ul class="entry__people">
          {% for p in item.people %}<li><span>{{ p.name }}</span><span class="entry__when">{{ p.when }}</span></li>{% endfor %}
        </ul>
        {% endif %}
      </article>
      {% endfor %}
    </div>
  </section>
{% endfor %}
</div>
