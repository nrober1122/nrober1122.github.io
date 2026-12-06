---
layout: archive
title: "Publications"
permalink: /publications/
author_profile: true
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
{% assign preprints = pubs | where: "status", "preprint" %}
{% assign theses = pubs | where_exp: "p", "p.type contains 'thesis'" %}

You can also find my articles on [my Google Scholar profile]({{ site.author.googlescholar }}).

{% if preprints.size > 0 %}
Pre-prints
======
{% for pub in preprints %}{% include publication-single.html %}{% endfor %}
{% endif %}

Peer-Reviewed Publications
======
{% for pub in pubs %}{% unless pub.status == "preprint" or pub.type contains "thesis" %}{% include publication-single.html %}{% endunless %}{% endfor %}

Theses
======
{% for pub in theses %}{% include publication-single.html %}{% endfor %}
