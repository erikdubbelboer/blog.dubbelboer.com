---
title: Making a 3D tower defense game with Codex and Claude
layout: post
description: How I built a 3D tower defense game with Codex and Claude and used playtest recordings to improve the first minute of gameplay.
keywords: tower defense game codex claude ai llm gamedev game development playtesting typescript webgl
---

Last year I [made a small game with Gemini](/2025/02/09/attraction-game-gemini.html). I didn't look at the code until the end.

This time I wanted to see how far I could get making a bigger game from scratch using Codex and Claude together, without looking at the code at all. I was also wondering what each of them was good at.

The result so far is [Not in my garden!](https://dubbelboer.com/not-in-my-garden/), a 3D browser tower defense game where you can still [change the maze](https://dubbelboer.com/not-in-my-garden/maze/) while the robots are walking through it.

<video width="1280" height="720" class="resizeimg" controls playsinline preload="none" poster="/images/not-in-my-garden.webp">
  <source src="/videos/not-in-my-garden.mp4" type="video/mp4">
</video>

## The first minute of gameplay

I think I've spent more time on the first minute of the game than most people spend playing it :)

I had Claude change the start of the game and asked Codex to check the changes. In its simulations lowering the cost of the second upgrade from 16 to 15 XP reduced the median wait from 15.5 to 5.4 seconds. Why? The first wave gives you 23 XP and the first upgrade costs 8. At 16 you're one robot short and have to wait for the next wave.

Codex also noticed a player in the [Poki Playtest videos](https://developers.poki.com/guide/playtesting) who spent 16 seconds trying to plant something and then gave up. To fix this we added hints that show where to plant.

[![Poki for Developers dashboard showing average playtime across seven Player Fit tests](/images/not-in-my-garden-player-fit.png){:class="resizeimg" width="1938" height="1258" loading="lazy"}](/images/not-in-my-garden-player-fit.png)

As you can see the average playtime went from 3m 36s to 6m 59s. The test at the top was still running when I took the screenshot. We changed quite some things in between so I can't really say how much that 1 XP helped :)

## Generating game music with AI

I asked Codex to watch a couple of playtests and generate 4 different songs that fit the game. What I really liked was that it also wrote a simple HTML page where I could watch a recording of the game and press 1, 2, 3 or 4 to switch between the songs.

The one I liked most for the menu was a bit too relaxing for when you're being attacked by a lot of robots. So I asked for 4 more variations. Getting the transition to sound right when pressing Play took a couple of tries.

## Final Thoughts

So which one would I use to make another game? Both :)

In my experience Opus is still better at making a game with a nice feel that is fun to play. Astra is better at generating audio and reviewing Poki Playtest videos. One thing I would do again next time is have one make a change and ask the other to find out what I broke.
