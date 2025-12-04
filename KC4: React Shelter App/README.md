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
