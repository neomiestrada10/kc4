## Let's help our local shelter!

Our local shelter needs identification cards for all the animals ready to be adopted. We volunteer your time to help with some of those.

Write a new component called AnimalCard that accepts 3 props `title`, `description`, and `imageUrl`.

Inside the component, render the title in an `<h1>` tag, the description in a `<p>` tag, and pass the `imageUrl` into an img tag like `<img src={imageUrl}/>`. Make five instances of this single component with different props (data) for each instance created.

Optional Bonus: Use `alt` text with props for your images. Implement passing the  `alt` text (using props syntax) into each new component instance.

**__Notes: You can use any image that you want. The title should be a name, and the description should be a little about the animal.__**

### Troubleshooting

If you see the following error, you can install vite globally using `npm install -g vite`

```
> react-javascript@1.0.0 build
> vite build

sh: vite: command not found
```


> ⚠️ Clone this repo into your `techtonica-knowledge-checks` folder and push your changes there, [see demo](https://www.dropbox.com/scl/fi/hg39hhze34487jgrae15w/Move-Knowledge-Check-into-Private-Repo.gif?rlkey=nv9b29p5rvflecqaa1ok7dwb6&st=0b9wfaup&dl=0). Be sure to add the appropriate staff contributors. Before you are able to push your changes to your new private repository you will need to "uninitialize git" repository in the __**cloned root directory**__ `rm -rf .git`. 
> 
> If you want to create a new private repo instead of pushing into your `techtonica-knowledge-checks` folder, you will need to then reinitialize to your new repo.
> ```
> git init
> git add .
> git commit -m "Initial commit"
> git remote add origin <remote-repository-url>
> git push -u origin <your-branch-name>
> ```

Submit your work [here](https://docs.google.com/forms/d/e/1FAIpQLSf9ttURTZowN_DEqG_SRKKI7vKMnCmnmXCPF5lxy66bqDRChg/viewform) by your knowledge check deadline at which time the form will be closed and no other submissions will be accepted unless you have previously arranged for an extension.
