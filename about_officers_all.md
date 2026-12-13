---
layout: page
title: "Previous Officers"
permalink: /about_officers_all/
---

<link rel="stylesheet" href="{{ '/assets/css/officers.css' | relative_url }}">

<div class="si-archive-intro">
  <p>Past section officers, by year.</p>
  <a href="{{ '/about_officers/' | relative_url }}">View current officers</a>
</div>

{% assign archive_years = "2025|2024|2023|2022|2021|2020|2019|2018|2017|2016|2015|2014|2013|2012" | split: "|" %}
<nav class="si-archive-year-links" aria-label="Jump to officer year">
{% for year_text in archive_years %}
  <a href="#officers-{{ year_text }}">{{ year_text }}</a>
{% endfor %}
</nav>

<div class="si-officer-years">
{% for year_text in archive_years %}
  {% assign officer_year = year_text | plus: 0 %}
  {% include yearly_officer_table.html requested_year=officer_year %}
{% endfor %}
</div>
