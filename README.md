# Frontend Mentor - Contact form solution

This is a solution to the [Contact form challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/contact-form--G-hYlqKJj).

## Overview

## Screenshot

### Desktop-design
![screenshot](./screenshots/desktop.png)

### Mobile-design
![screenshot](./screenshots/mobile_1.png)
![screenshot](./screenshots/mobile_2.png)

### Links

- [Solution URL:](https://your-solution-url.com)
- [Live Site URL:](https://your-live-site-url.com)

## My process

### Built with

-- HTML -- 
- Semantic HTML5 markup
- Accessible forms

-- CSS --
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- Responsive design with `clamp()`
- Custom radio and checkbox styling
- CSS transitions and animations
- `prefers-reduced-motion` support

-- JavaScript -- 
- DOM manipulation
- Constraint Validation API
- Event handling 
- `setTimeout` for success message auto-hide

-- ACCESSIBILITY --
- ARIA attributes
- Keyboard navigation

### What has been implemented

The HTML structure follows the BEM methodology. Accessibility has been prioritized: error messages are linked to their corresponding form fields via the `aria-describedby` attribute, and logically related fields are grouped using the `<fieldset>` element.

Responsive design is implemented using the CSS `clamp()` function. CSS Grid is used to arrange the first and last name input fields, as well as the radio buttons; media queries (`@media`) allow these groups of elements to be displayed in a single column on mobile devices or in two columns on desktop computers. For touch-enabled devices, the `:hover` state is disabled using the `@media (hover: hover)` media query. The appearance of radio buttons and checkboxes is defined via the `::after` pseudo-element, while their interactive behavior is managed through the `:checked` pseudo-class and the CSS `transition` property. Native browser form validation is disabled (using the `novalidate` attribute), and data validation is handled via the Constraint Validation API. For users who have enabled the "reduced motion" setting in their system preferences (`prefers-reduced-motion`), animation effects are disabled.

Form validation is performed using JavaScript. Once the form is filled out with valid data and submitted, the `classList.add()` method applies a modifier class (`--open`) to the notification block, informing the user of a successful submission; additionally, calling `focus()` on the notification heading ensures that screen readers announce the success. By default, this notification is hidden (using `display: none`, in line with BEM principles). A timer (`setTimeout()`) is used to subsequently remove the modifier class via `classList.remove()`. Furthermore, when the submit button is clicked, the form is cleared using the `form.reset()` method.

### Continued development

Moving forward, the plan is to optimize the website by implementing less resource-intensive animations. I also continue to study accessibility and, wherever possible, apply best practices in my projects.
At the moment, my primary focus is on accessibility.

### Useful resources

- [Client-side form validation](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation) - An article that’s a great help for setting up custom validation
- [Basic native form controls](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Basic_native_form_controls) - An article that will help you get comfortable with the basic controls of a native form

## Author

- Website - [Contact form](https://www.your-site.com)
- Frontend Mentor - [@IIIRNBY](https://www.frontendmentor.io/profile/IIIRNBY)
