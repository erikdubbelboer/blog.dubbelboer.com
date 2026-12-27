---
title: Posts
layout: default
---

<div class="archive-heading">
  <h1>{{ page.title }}</h1>
  <a href="/atom.xml">
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="2.5" cy="13.5" r="1.8" fill="#e57019"/>
      <path d="M1 8a7 7 0 0 1 7 7M1 2a13 13 0 0 1 13 13" stroke="#e57019" stroke-width="2.5" fill="none"/>
    </svg>
    RSS
  </a>
</div>
<ul class="posts">
{% for post in site.posts %}
  <li>
    <a href="{{ post.url }}">
      <span>{{ post.title | smartify }}</span>
      <time datetime="{{ post.date | date: "%Y-%m-%d" }}">{{ post.date | date_to_string }}</time>
    </a>
  </li>
{% endfor %}
</ul>
