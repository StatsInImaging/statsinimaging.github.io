---
layout: page
title: JSM Student Paper Competition Archive
permalink: /jsm_competitions_all/
---

<link rel="stylesheet" href="{{ '/assets/css/about-si.css' | relative_url }}">
<link rel="stylesheet" href="{{ '/assets/css/jsm-awards.css' | relative_url }}">

{% assign award_years = "2026|2024|2023|2022|2021|2019|2018|2017|2016" | split: "|" %}
<nav class="si-about-related si-jsm-years" aria-label="Jump to award year">
  {% for year_text in award_years %}
  <a href="#jsm-{{ year_text }}">{{ year_text }}</a>
  {% endfor %}
</nav>

{% for year_text in award_years %}
  {% assign award_year = year_text | plus: 0 %}
  {% include jsm_awards.html year=award_year %}
{% endfor %}

<nav class="si-about-related" aria-label="JSM awards">
  <a href="{{ '/jsm_competitions/' | relative_url }}">← JSM Student Paper Competition</a>
</nav>
