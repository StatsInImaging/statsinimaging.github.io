---
layout: page
title: SMI Student Paper Competition Archive
permalink: /smi_competitions_all/
---

<link rel="stylesheet" href="{{ '/assets/css/about-si.css' | relative_url }}">
<link rel="stylesheet" href="{{ '/assets/css/jsm-awards.css' | relative_url }}">

{% assign award_years = "2026|2024|2023|2022|2020-2021|2017" | split: "|" %}
<nav class="si-about-related si-jsm-years" aria-label="Jump to award year">
  {% for year_text in award_years %}
  <a href="#smi-{{ year_text }}">{{ year_text | replace: "-", "–" }}</a>
  {% endfor %}
</nav>

{% for year_text in award_years %}
  {% if year_text contains "-" %}
    {% assign award_year = year_text %}
  {% else %}
    {% assign award_year = year_text | plus: 0 %}
  {% endif %}
  {% include smi_awards.html year=award_year %}
{% endfor %}

<nav class="si-about-related" aria-label="SMI awards">
  <a href="{{ '/smi_competitions/' | relative_url }}">← SMI Student Paper Competition</a>
</nav>
