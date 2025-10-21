# 🌟 HNG Stage 1 — Contact & About Pages

Hey everyone 👋  
This is my **Stage 1 task** for the HNG Internship (HNGi11)!  

It’s a continuation of my Stage 0 Profile Card, but this time, we’ve leveled up — I built **two new pages**: a **Contact Page** with form validation and an **About Me Page** that shares my reflections and goals.

---

## 🚀 Live Demo

👉 Check it out here: (https://tbnelly.github.io/Stage-1-HNG-Contact-and-About-Page/index.html)

## 💻 GitHub Repo

📂 [https://github.com/Tbnelly/Stage-1-HNG-Contact-and-About-Page]

---

## 🧩 What This Project Includes

### 🏠 Home (Profile Page)
This is the main page where my profile card lives. It shows:

- My name and bio  
- A live display of the current time (in milliseconds)  
- My social media links  
- My hobbies and dislikes  

Everything’s built with **semantic HTML**, and it’s fully **responsive**.  
Test IDs like `test-profile-card`, `test-user-name`, `test-user-avatar`, etc., are all included for testing purposes.

---

### 📞 Contact Page
This page has a **contact form** with built-in validation using JavaScript.

**Form Fields:**

| Field       | Test ID                  | Validation                   |
|------------|-------------------------|------------------------------|
| Full Name  | test-contact-name        | Required                     |
| Email      | test-contact-email       | Must be valid (name@example.com) |
| Subject    | test-contact-subject     | Required                     |
| Message    | test-contact-message     | At least 10 characters       |
| Submit Button | test-contact-submit    | Validates form               |
| Error Messages | test-contact-error-*  | Shown for invalid input      |
| Success Message | test-contact-success | Shown on successful submit   |

**Accessibility Features:**

- All inputs have labels  
- `aria-describedby` for errors  
- Fully keyboard-navigable  

---

### 🙋‍♀️ About Me Page
This page is more personal — I shared a bit about my **bio, goals, areas I’m improving**, and a **note to my future self**.  

**Sections & Test IDs:**

- Bio → `test-about-bio`  
- Goals → `test-about-goals`  
- Confidence → `test-about-confidence`  
- Note to Future Self → `test-about-future-note`  
- Extra Thoughts → `test-about-extra`  

Everything is wrapped in:

```html
<main data-testid="test-about-page"> ... </main>

📱 Responsiveness & Accessibility:

✅ Semantic HTML
✅ Works on mobile, tablet, and desktop
✅ All inputs have proper labels
✅ Fully keyboard-navigable
✅ Clean and easy-to-read layout

🛠️ Built With

HTML5

CSS3 (Flexbox + Media Queries)

Vanilla JavaScript

🧠 What I Learned

This stage really helped me focus on form validation, accessibility, and making everything responsive without frameworks.
It also made me appreciate clean structure having one JS file handle multiple pages feels great 😄

## 📸 Preview

![Contact and About ScreenShot ](./images/screenshot.PNG)




🙌 Credits

Big thanks to HNG Internship for the challenge and to MDN docs for always saving the day 😅