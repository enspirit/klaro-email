---
title: How to keep newsletters and notifications out of your Thunderbird inbox
description: One Thunderbird filter recognises mass mail by a hidden header and moves it to a folder of its own when it arrives.
status: draft
habit: aside
client: thunderbird
sources:
  - title: "Mozilla Support: Organize your messages using filters"
    url: https://support.mozilla.org/en-US/kb/organize-your-messages-using-filters
---

Your Thunderbird inbox is full, and most of it was not written by a person. The habit that cures it is [Work or aside](habit:aside): what no person wrote leaves the inbox when it arrives, and waits for you in a folder of its own.

Thunderbird is good at this. Its filters can read the hidden lines of an email, the headers, and mass mail carries one that says how to unsubscribe: `List-Unsubscribe`.

## Set it up

1. Create a folder: right-click your account, choose `New Folder`, and name it `Aside`.
2. Open the menu `Tools`, then `Message Filters`. Choose your account at the top, and click `New`.
3. Name the filter `Aside`.
4. In the condition, open the first list, where it says `Subject`, and choose `Customize` at the bottom. Type `List-Unsubscribe`, click `Add`, then `OK`.
5. Choose `List-Unsubscribe` in that list, then `contains`, and type `http`.
6. As the action, choose `Move Message to`, and the folder `Aside`.
7. Click `OK`.

To clean up what is already there, select the filter, choose your inbox under `Run selected filter(s) on`, and click `Run Now`.

Some mailings unsubscribe by email rather than by a link. Add a second condition, `List-Unsubscribe` contains `mailto`, and choose `Match any of the following`.

## Where it stops

The header recognises mass mail well, and nothing else. A receipt or a notification without it stays in the inbox, and the ones that carry it are mixed with newsletters. A filter also runs where Thunderbird runs: while your computer is off, your phone shows everything.
