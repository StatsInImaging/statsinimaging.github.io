---
layout: page
title: "Previous Officers"
permalink: /about_officers_all/
---

<link rel="stylesheet" href="{{ '/assets/css/officers.css' | relative_url }}">

<div class="si-archive-intro">
  <p>Recognizing the officers who have served the Statistics in Imaging Section.</p>
  <p class="si-archive-guidance">Select a year to see its officers. Affiliations are included where documented for that service year.</p>
  <a href="{{ '/about_officers/' | relative_url }}">Meet our current officers <span aria-hidden="true">→</span></a>
</div>

{% assign archive_years = "2025|2024|2023|2022|2021|2020|2019|2018|2017|2016|2015|2014|2013|2012" | split: "|" %}
<div class="si-officer-years">
{% for year_text in archive_years %}
  {% assign officer_year = year_text | plus: 0 %}
  {% include yearly_officer_table.html requested_year=officer_year initially_open=forloop.first %}
{% endfor %}
</div>
