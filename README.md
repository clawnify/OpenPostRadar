<picture>
  <source media="(prefers-color-scheme: dark)" srcset="readme-banner-dark.png" />
  <img src="readme-banner.png" alt="OpenPostRadar: posts found, comments drafted, posted by you. The queue of posts to answer, with a drafted comment and its match score enlarged" width="100%" />
</picture>

# OpenPostRadar: The Open-Source Social Listening Tool for Finding Posts Worth Answering

[![Deploy with Clawnify](https://app.clawnify.com/deploy-button.svg)](https://app.clawnify.com/deploy?repo=clawnify/OpenPostRadar)

Part of the [Clawnify v1 library](https://www.clawnify.com/v1/linkedin-social-listening?utm_source=github&utm_medium=readme&utm_campaign=OpenPostRadar): working internal apps you add to your workspace and adapt to your business.

Your agent searches LinkedIn for people asking about what you do, skips every post you have already seen, and queues each find with why it matters, a drafted comment and who should post it. You post the comment yourself: nothing goes out on its own. An open-source app template provided by [Clawnify.com](https://clawnify.com).

Think of it as an open-source alternative to social listening tools like **Brand24**, built for one job: finding the conversations worth joining. There is no per-keyword plan, so you add as many searches as you want.

Built with **React + Tailwind** on a **Hono API** and a **SQLite** database, with a full OpenAPI surface so an agent can drive it.

## See it in action

Conceptual UI illustrations of the app's main capabilities, with fictional example data. Open an image to see the details.

| A reason and a draft for every find | You post it yourself |
|---|---|
| [![Conceptual queue card: a restaurant owner's post asking about payroll, a 92% match with the reason it matters, and a drafted comment being edited. Behind it, a second find from Reddit.](previews/draft.png)](previews/draft.png) | [![Conceptual queue card with the Copy comment and open post button being clicked. Behind it, the history of posts already commented on, with who posted each one.](previews/post.png)](previews/post.png) |
| **It learns what you skip** | **Runs on your schedule** |
| [![Conceptual queue card for a job ad with a low match score and the skip reasons: not relevant, a competitor, already answered, not our audience. Behind it, the searches with how many of their finds were commented on and skipped.](previews/learn.png)](previews/learn.png) | [![Conceptual schedule card: the agent that runs the searches, the time, weekdays only, and the next run. Behind it, the playbook of search wordings the agent has learned work.](previews/schedule.png)](previews/schedule.png) |

## What it does

Answering the right post at the right moment is one of the cheapest ways to get in front of a buyer, and one of the most tedious: search, scroll, open, judge, write, repeat, every day. OpenPostRadar splits that work:

- **Your agent does the searching.** For each search it starts from your words, tries up to two wordings of its own, reads every post in full and scores it against what you said you hope to find.
- **You keep the judgement, and the account.** Each find arrives with a relevance score, a one-line reason, a drafted comment and a suggested voice. You edit it, copy it, open the post and comment as yourself. The agent never comments, likes, connects or messages.
- **The app keeps the record.** A post is identified by its link, so nothing is queued twice and a post you skipped stays skipped. History shows what you commented and what you skipped, with the reason.
- **It gets better at your taste.** The agent reads your edits and your skip reasons before its next run, and keeps a short playbook of the wordings that found real asks. You can read and edit that playbook.

It is built for LinkedIn first. A search can target Reddit instead: start its line with `reddit:` when you deploy, or set its `platform` through the API. Each card shows which of the two a post came from.

## Using it on Reddit

Reddit is quicker to turn on you than LinkedIn, so a few habits matter more there:

- **Say who you are.** If your comment mentions what your company makes, say you work on it. The agent never adds that line for you; write it in your own words.
- **Read the subreddit's rules first.** Some ban promotion outright. The agent leaves out posts from subreddits whose rules say so and tells you.
- **Answer the question, then stop.** Drafts carry no pitch and no link on purpose.
- **Use your own account, and use it slowly.** Take part as yourself in the subreddits you care about, with no mention of your company in most of what you write. The app never posts, votes, creates, buys or shares accounts.

## How it works

1. **Say who comments.** Add your company page and each person who answers for it, with a line on how they talk. Every suggestion names one, because the same reply lands differently from a founder than from a logo.
2. **Tell it what to look for.** A few short searches, each with a line on what a good find looks like ("people asking who can help them with X" beats "X").
3. **Schedule it.** Pick the agent and the time it runs, on weekdays or every day. You can also run everything now, or one search on its own.
4. **Work the queue.** Read the post and the reason, edit the comment, copy it and open the post. Mark it commented, or skip it with a reason.
5. **Check what works.** Each search shows how many of its finds you commented on and how many you skipped, so you can see which ones are worth keeping.

## What it deliberately doesn't do

- **It doesn't post for you.** No comment, like, reaction, connection request or message ever leaves the app or the agent. A person posts every comment from their own account.
- **It doesn't hammer the platforms.** The agent guide keeps it to one tab, one search at a time, a handful of posts opened per run and at most 15 added to the queue a day. If a platform shows a security check or a login prompt, the agent stops using its pages for that run and tells you.
- **It doesn't call a model.** The app stores, deduplicates and schedules. The reading, scoring and drafting are your agent's work, so the app costs nothing to run on its own.

## Running it

On Clawnify, deploy it with the button above, add your voices and searches, then pick the agent and the time on the **Searches** page.

Locally:

```bash
pnpm install
pnpm dev          # UI on :5173, API on :8787
pnpm test
```

Outside Clawnify there is no scheduler, so ask your own agent to run it: [`agent.md`](agent.md) is the full procedure, and the API describes itself at `/api/openapi.json` and `/llms.txt`.

<!-- clawnify:access:start -->
## Sign-in and access

On [Clawnify](https://clawnify.com), sign-in, access and roles are run by the platform, not written into this app: they are the code where one mistake exposes your data.

- **One sign-in for every app.** Your team signs in to Clawnify once. This app has no login page, password reset or user table of its own.
- **Private by default.** Only your workspace's members and agents can open it. Every other request is refused before it reaches the app's code. Owners can require two-factor sign-in.
- **People and roles.** Each request carries the verified person (`user(c)` from `@clawnify/app`), and `members(env)` (0.4.20 and later) lists the workspace with names, photos and roles. `hasRole(c, "admin")` keeps an action to admins on Team plans and above.
- **Public only where declared.** As shipped, every path is private. To open one to anyone, such as a form or a webhook, list it under `api.public_routes` in `clawnify.json`.

Running this app outside Clawnify? There is no sign-in in the code, so put your own in front of it. [How access works](https://docs.clawnify.com/concepts/apps/#who-can-open-your-app)
<!-- clawnify:access:end -->

## License

MIT
