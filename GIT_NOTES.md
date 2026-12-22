# Git & GitHub Notes

A practical reference for managing projects in the `Frontend_Prep`
repository.

> **Repository root:** `D:\Frontend_Prep`\
> **Remote:** `origin`\
> **Main branch:** `main`

------------------------------------------------------------------------

## 1. Basic Git workflow

Use this workflow when you have made changes locally and want to upload
them to GitHub.

### Check the current status

``` bash
git status
```

Shows: - The current branch. - Whether your local branch is ahead of or
behind the remote branch. - Modified, staged, and untracked files.

### Stage changes

Stage a particular file or folder:

``` bash
git add path/to/file
git add reactjs/passwordGenerator/
```

Stage all changes in the repository:

``` bash
git add .
```

Use `git status` after staging to check exactly what will be committed.

### Commit changes

``` bash
git commit -m "Your descriptive commit message"
```

A commit saves a snapshot of the staged changes in your local Git
history. It does **not** upload them to GitHub.

### Push commits to GitHub

``` bash
git push origin main
```

This uploads your local `main` branch commits to the remote branch named
`main`.

------------------------------------------------------------------------

## 2. Important Git terms

  Term                Meaning
  ------------------- ------------------------------------------------------
  Working directory   The files you are currently editing.
  Staging area        Changes selected with `git add` for the next commit.
  Commit              A saved snapshot in local Git history.
  Local repository    The Git repository on your computer.
  Remote repository   The repository hosted on GitHub.
  `origin`            The conventional name for your GitHub remote.
  `main`              The branch used in this repository.
  `HEAD`              A reference to the commit currently checked out.
  Rebase              Replays commits on top of another commit or branch.
  Stash               Temporarily stores uncommitted changes.

### The three main stages

``` text
Working directory
       |
       | git add
       v
Staging area
       |
       | git commit
       v
Local repository
       |
       | git push
       v
GitHub (remote repository)
```

------------------------------------------------------------------------

## 3. Understanding `git status`

Git may show these sections:

### Changes not staged for commit

Example:

``` text
Changes not staged for commit:
    modified: .gitignore
    modified: reactjs/counter-project/counter-project2/src/App.jsx
```

These files have been modified, but you have not run `git add` on them.

### Changes to be committed

These files are staged and will be included in your next commit.

### Untracked files

These are new files Git is not tracking yet. They need to be added with
`git add` if you want to include them in a commit.

**Always check `git status` before committing or pushing.**

------------------------------------------------------------------------

## 4. What happened when the Password Generator push was rejected?

While adding the Password Generator project, this command was run:

``` bash
git push origin main
```

Git rejected the push with an error similar to:

``` text
! [rejected] main -> main (fetch first)

Updates were rejected because the remote contains work
that you do not have locally.
```

### Why did this happen?

The GitHub repository had a commit that the local repository did not yet
contain. In other words, the local and remote branches had diverged.

For example, imagine this simplified history:

``` text
          C  Local: Password Generator commit
         /
A ------ B
         \
          D  Remote: GitHub commit
```

Both branches share commits `A` and `B`, but each has a different new
commit.

Git rejected the push because it could not safely move the remote branch
forward without first integrating the remote work.

**Important:** A rejected push does not mean your local commit was lost.
Your Password Generator commit was still saved locally.

------------------------------------------------------------------------

## 5. Why did `git pull --rebase` fail initially?

The first attempt was:

``` bash
git pull --rebase origin main
```

Git returned:

``` text
error: cannot pull with rebase: You have unstaged changes.
error: Please commit or stash them.
```

We then checked:

``` bash
git status
```

It showed two modified files:

``` text
modified: .gitignore
modified: reactjs/counter-project/counter-project2/src/App.jsx
```

These were local changes that had not been committed.

Git stopped the rebase because it needed a clean working directory to
safely replay the local commits.

We did not want to lose those changes, so we used **Git stash**.

------------------------------------------------------------------------

## 6. Understanding Git stash

Stash temporarily saves uncommitted changes so that you can work on
something else without committing those changes.

### Save the current changes

``` bash
git stash push -m "Save pending local changes"
```

In our Password Generator situation, we used:

``` bash
git stash push -m "Save pending gitignore and counter project changes"
```

This saved the modifications to `.gitignore` and
`counter-project2/src/App.jsx` and cleaned the working directory.

### See saved stashes

``` bash
git stash list
```

### Restore the latest stash and remove it from the stash list

``` bash
git stash pop
```

This is what we used after the rebase succeeded.

### Restore a stash without removing it

``` bash
git stash apply
```

Unlike `pop`, `apply` keeps the stash entry. This is useful if you want
to restore the changes but retain the saved copy temporarily.

### Remove a stash

``` bash
git stash drop
```

Use this only when you are sure you no longer need that stash.

### Important notes about stash

-   `git stash` normally saves tracked-file changes, including staged
    and unstaged changes.
-   To include untracked files, use `git stash -u`.
-   `git stash pop` can produce conflicts if the restored changes
    overlap with newer changes.
-   Do not drop a stash until you have confirmed that the restored work
    is safe.

------------------------------------------------------------------------

## 7. Understanding `git pull --rebase`

Command:

``` bash
git pull --rebase origin main
```

This performs two main operations:

1.  Fetches the latest commits from the remote `origin` branch `main`.
2.  Replays your local commits on top of the updated remote branch.

For example:

### Before rebase

``` text
          C  Local commit
         /
A ------ B
         \
          D  Remote commit
```

### After rebase

``` text
A ------ B ------ D ------ C'
```

`C'` contains the changes from your original local commit `C`, replayed
on top of `D`. Its commit hash is different because it is a new commit
object.

### What does `origin main` mean?

-   `origin`: the remote repository.
-   `main`: the branch on that remote.

### Rebase versus merge

-   `git pull origin main` normally fetches and integrates remote
    changes using the configured pull strategy; it may create a merge
    commit.
-   `git pull --rebase origin main` replays local commits on top of the
    remote branch, usually keeping the history linear.

Do not rebase commits that other people are already relying on unless
your team has agreed to that workflow.

------------------------------------------------------------------------

## 8. The exact workflow that resolved our Password Generator push

This is the sequence that worked in our situation.

**Starting directory:**

``` bash
cd D:\Frontend_Prep
```

### Step 1: Check local changes

``` bash
git status
```

We found: - `.gitignore` was modified. -
`reactjs/counter-project/counter-project2/src/App.jsx` was modified.

### Step 2: Temporarily save those changes

``` bash
git stash push -m "Save pending gitignore and counter project changes"
```

### Step 3: Integrate GitHub's latest commit

``` bash
git pull --rebase origin main
```

The rebase completed successfully.

### Step 4: Restore our saved local changes

``` bash
git stash pop
```

The previously saved `.gitignore` and `App.jsx` modifications were
restored.

### Step 5: Push the Password Generator commit

``` bash
git push origin main
```

**Result:** The Password Generator project was successfully pushed to
GitHub, and the other local modifications were restored.

Note that the restored `.gitignore` and `App.jsx` changes were still
uncommitted. They were not automatically included in the Password
Generator commit.

------------------------------------------------------------------------

## 9. What if a rebase reports conflicts?

If this happens:

``` text
CONFLICT (content): Merge conflict in some-file
```

Do not panic. Git is asking you to resolve differences between the
versions.

### Step 1: Identify conflicted files

``` bash
git status
```

### Step 2: Open each conflicted file

You may see markers like:

``` text
<<<<<<< HEAD
Code from the updated base branch
=======
Code from your local commit
>>>>>>> your-commit
```

Understand both versions, edit the file to keep the correct final
content, and remove the conflict markers.

### Step 3: Mark the conflict as resolved

``` bash
git add path/to/conflicted-file
```

### Step 4: Continue the rebase

``` bash
git rebase --continue
```

Repeat the resolve, add, and continue steps if more conflicts appear.

### If you need to cancel the rebase

``` bash
git rebase --abort
```

This returns the branch to its state before the rebase started. Do not
use it casually if you are unsure what state your work is in.

After the rebase finishes, restore any stashed work if you had stashed
it:

``` bash
git stash pop
```

Then check `git status` and push when ready.

------------------------------------------------------------------------

## 10. Common Git errors and what they mean

  ------------------------------------------------------------------------------------------------------------
  Error or message                                       Meaning                 First thing to check
  ------------------------------------------------------ ----------------------- -----------------------------
  `Updates were rejected (fetch first)`                  Remote has commits      `git status`, then integrate
                                                         missing locally.        remote changes.

  `cannot pull with rebase: You have unstaged changes`   Local modifications     `git status`; commit or stash
                                                         need to be handled      the changes.
                                                         first.                  

  `nothing to commit, working tree clean`                No new tracked changes  Check whether you already
                                                         are waiting to be       committed them.
                                                         committed.              

  `Please tell me who you are`                           Git author identity is  Configure `user.name` and
                                                         not configured.         `user.email`.

  `CONFLICT`                                             Git could not           Open the conflicted files and
                                                         automatically combine   resolve them.
                                                         changes.                

  `src refspec main does not match any`                  The local branch may    `git branch --show-current`
                                                         not be named `main`, or and `git log`.
                                                         there may be no commit  
                                                         yet.                    
  ------------------------------------------------------------------------------------------------------------

### Configure your Git identity (if needed)

``` bash
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"
```

Use the name and email you want associated with your commits.

------------------------------------------------------------------------

## 11. Useful commands for daily reference

  -------------------------------------------------------------------------
  Command                               Purpose
  ------------------------------------- -----------------------------------
  `git status`                          Check working tree and branch
                                        status.

  `git branch`                          List local branches.

  `git branch --show-current`           Show current branch.

  `git remote -v`                       Show configured remote URLs.

  `git log --oneline`                   View compact commit history.

  `git diff`                            See unstaged changes.

  `git diff --staged`                   See staged changes.

  `git add .`                           Stage changes in the current
                                        repository.

  `git restore path/to/file`            Discard unstaged changes to a file.

  `git restore --staged path/to/file`   Unstage a file without discarding
                                        its edits.

  `git stash list`                      List saved stashes.

  `git fetch origin`                    Download remote updates without
                                        integrating them.

  `git pull --rebase origin main`       Update local main and replay local
                                        commits.

  `git push origin main`                Push local main to GitHub.
  -------------------------------------------------------------------------

**Caution:** `git restore` can discard edits. Check the file and status
before using it.

------------------------------------------------------------------------

## 12. Recommended workflow for this repository

When adding a new React project, for example `passwordGenerator`:

``` bash
cd D:\Frontend_Prep

git status

git add reactjs/passwordGenerator/

git status

git commit -m "Added React password generator project"

git push origin main
```

If the push is rejected because GitHub has newer commits:

1.  Check `git status`.
2.  If you have uncommitted work, commit it or stash it safely.
3.  Run `git pull --rebase origin main`.
4.  Resolve any conflicts if Git reports them.
5.  Restore your stash if you created one.
6.  Check `git status` again.
7.  Run `git push origin main`.

Do not use `git push --force` as a quick fix for a rejected push. It can
overwrite remote history.

------------------------------------------------------------------------

## 13. A few habits worth remembering

-   Run `git status` before and after important Git operations.
-   Write meaningful commit messages that describe the change.
-   Never commit `node_modules/` or generated `dist/` folders.
-   Keep `package.json` and `package-lock.json` in your React projects.
-   Do not discard changes unless you are certain you no longer need
    them.
-   Use stash for temporary storage, not as a permanent backup.
-   Pull remote changes before pushing when the remote branch has moved
    ahead.
-   Read the complete Git error message before choosing a command.

------------------------------------------------------------------------

**End of notes --- keep this file in the root of `Frontend_Prep` and
update it as you learn more Git commands.**
