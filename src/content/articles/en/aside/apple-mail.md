---
title: How to keep newsletters and notifications out of your Apple Mail inbox
description: One rule in Mail on your Mac recognises mailing lists by a hidden header and moves them to a mailbox of their own.
status: draft
habit: aside
client: appleMail
sources:
  - title: "Mail User Guide for Mac: Use rules to manage emails you receive"
    url: https://support.apple.com/guide/mail/cpmlprefrulesadd/mac
---

Your inbox in Apple Mail is full, and most of it was not written by a person. The habit that cures it is [Work or aside](habit:aside): what no person wrote leaves the inbox when it arrives, and waits for you in a mailbox of its own.

You need a Mac: Mail on the iPhone has no rules of this kind. A rule on the Mac can read the hidden lines of an email, the headers, and most mailings carry one that names their list: `List-Id`.

## Set it up

1. In the menu `Mailbox`, choose `New Mailbox`, and name it `Aside`.
2. In the menu `Mail`, choose `Settings`, then `Rules`, and click `Add Rule`.
3. Describe it: `Aside`.
4. In the condition, open the first pop-up menu, choose `Edit Header List`, and add `List-Id`.
5. Choose `List-Id` in that menu, then `contains`, and type a dot: every list has one in its name.
6. As the action, choose `Move Message` to mailbox `Aside`.
7. Click `OK`. Mail asks whether to apply the rule to what is already there: click `Apply` if you want to clean up.

## Or let Mail guess

Recent versions of Mail sort the inbox into categories, such as Transactions, Updates and Promotions. It takes no setup, and it is a good start. It decides alone, and it does not move anything out of the inbox.

## Where it stops

A receipt has no list, and stays in the inbox. The rule runs on your Mac, while Mail is open: until then, your iPhone shows everything. And each exception is one more rule to keep.
