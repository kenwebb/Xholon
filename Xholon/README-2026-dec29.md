Ken Webb
2026 Dec 29
I am trying to update the version of Xholon at github.com
- see notes in my notebook for today
- I have renamed the existing Xholon repo on github to Xholon-2019
- I then created a new empty repo called Xholon

-----
docs.github.com

my prompt:
I have an existing repository that is several years old.
I would like to rename this and start a new repositiory with the same name.
I will then recreate all the content to my new repo from the updated content on my linux computer.
How do I do this?

reply:
Ask Copilot

You can do this, but reusing the old repository’s original name will disable redirects from the old repository to the renamed one.

    Rename the existing repository
        Open the repository on GitHub.
        Select Settings. If needed, use the More menu first.
        In Repository Name, enter a temporary new name, such as project-archive.
        Click Rename.

    See Renaming a repository.

    Create a new repository
        Create a new repository under the same owner.
        Give it the original repository name.
        Do not initialize it with a README, license, or .gitignore if you plan to push your local content.

    Prepare your local Linux copy If you are using a fresh copy:

    git clone https://github.com/OWNER/NEW-REPOSITORY-NAME.git
    cd NEW-REPOSITORY-NAME

    Copy or recreate the updated content in this directory.

    Commit and push the content

    git add .
    git commit -m "Recreate repository with updated content"
    git push origin main

    Replace main with your branch name if necessary.

If you already have a local clone containing the updated content, update its remote URL instead:

git remote set-url origin https://github.com/OWNER/ORIGINAL-REPOSITORY-NAME.git
git add .
git commit -m "Recreate repository with updated content"
git push -u origin main

The old repository’s issues, stars, followers, and other references normally redirect after a rename, but creating a new repository with the old name means those redirects will no longer work. Workflows that use an action from the renamed repository also will not follow the rename.
Copilot uses AI. Check for mistakes.

-----


