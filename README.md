# your-toast 🍞

![npm](https://img.shields.io/npm/v/your-toast)
![GitHub stars](https://img.shields.io/github/stars/masaudahmod/your-toast)

Modern toast notification library for React apps.

✨ Clean & intuitive API
🍏 Glass-style UI
⚡ Lightweight & fast
🔄 Promise support
🎯 Fully controllable

---

## 🚀 Features

* 🔥 Minimal & powerful API (`toast()`)
* ⚡ Promise-based toast (`toast.promise`)
* 🎨 Multiple variants (default, success, error, loading, action)
* 📦 Stack management (auto limit)
* 🔁 Update & dismiss control
* ⏱ Auto dismiss with duration
* 🍏 Glass UI (modern design)
* 🌙 Dark mode ready

---

## 📦 Install

```bash
npm install your-toast
```

---

## 🚀 Basic Usage

```jsx
"use client";

import { YourToastProvider, toast } from "your-toast";

export default function App() {
  return (
    <YourToastProvider>
      <button onClick={() => toast("Hello from your-toast 🚀")}>
        Show Toast
      </button>
    </YourToastProvider>
  );
}
```

---

## 🎯 Variants

```js
toast("Default message");

toast.success("Saved successfully");

toast.error("Something went wrong");

toast.loading("Loading...");
```

---

## ⚡ Promise Toast

```js
toast.promise(fetchData(), {
  loading: "Loading...",
  success: "Data loaded!",
  error: "Something went wrong",
});
```

---

## 🔁 Update & Dismiss

```js
const id = toast("Uploading...");

// update
toast.update(id, {
  title: "Uploaded!",
  type: "success",
});

// dismiss
toast.dismiss(id);
```

---

## 🧩 Advanced Example

```js
toast("File deleted", {
  action: {
    label: "Undo",
    onClick: () => console.log("Undo clicked"),
  },
});
```

---

## 🎨 Supported Types

* `default`
* `success`
* `error`
* `loading`
* `action`

---

## 🛠 Developer Friendly

* Simple and predictable API
* No extra setup required
* Works with modern React (18+)
* Lightweight and customizable

---

## 🚧 Roadmap

* 🍏 Advanced glass UI polish
* 🎞 Animation improvements
* 🎨 Theme system
* 📱 Mobile UX optimization

---

## 📄 License

MIT

---

## 👨‍💻 Author

Masaud Ahmod

## ⭐ Support

If you find this useful, consider giving a ⭐ on GitHub:
👉 https://github.com/your-username/your-toast