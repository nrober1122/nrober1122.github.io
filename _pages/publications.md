---
layout: archive
title: "Publications"
permalink: /publications/
author_profile: true
# Filter chips, in display order (must match `topics` in _data/publications.yml).
topics: [reachability, safety filtering, neural feedback loops, marine robotics]
# Old per-paper pages (from the previous generator) redirect here.
redirect_from:
  - /publication/2021-1-rober2021geometric.html
  - /publication/2021-2-rober2021three.html
  - /publication/2022-11-martin2022reduced.html
  - /publication/2022-12-rober20223d.html
  - /publication/2022-6-rober2022backward.html
  - /publication/2023-10-rober2023backward.html
  - /publication/2023-11-rober2023hybrid.html
  - /publication/2023-12-rober2023thesis.html
  - /publication/2023-9-rober2023online.html
  - /publication/2025-12-mahesh2025safe.html
  - /publication/2025-12-rober2024constraint.html
  - /publication/2026-12-rober2026guardian.html
---

{% include base_path %}
{% assign pubs = site.data.publications | where_exp: "p", "p.hidden != true" %}

You can also find my articles on [my Google Scholar profile]({{ site.author.googlescholar }}).

<div class="pub-filters" role="toolbar" aria-label="Filter publications by topic">
  <button class="pub-filter" type="button" aria-pressed="true" data-topic="">all <span>{{ pubs.size }}</span></button>
  {% for t in page.topics %}{% assign n = pubs | where_exp: "p", "p.topics contains t" | size %}<button class="pub-filter" type="button" aria-pressed="false" data-topic="{{ t }}">{{ t }} <span>{{ n }}</span></button>{% endfor %}
</div>

<div class="pub-timeline">
{% assign years = pubs | group_by: "year" %}
{% for y in years %}
  <section class="pub-year">
    <h2 class="pub-year__label">{{ y.name }}</h2>
    <div class="pub-year__items">
      {% for pub in y.items %}{% include publication-single.html %}{% endfor %}
    </div>
  </section>
{% endfor %}
</div>
