document.addEventListener("DOMContentLoaded", () => {
  // Handle Sign Up button in navbar (works on all pages)
  const signupBtn = document.querySelector(".signup-btn");
  if (signupBtn) {
    signupBtn.addEventListener("click", (e) => {
      // If it's an <a>, let it work normally
      if (signupBtn.tagName.toLowerCase() === "a") return;
      // If it's a <button>, redirect manually
      e.preventDefault();
      window.location.href = "login.html";
    });
  }

  // Handle Get Started button on index page
  const ctaBtn = document.querySelector(".cta-btn");
  if (ctaBtn) {
    ctaBtn.addEventListener("click", () => {
      window.location.href = "login.html";
    });
  }

  // Inject posts on creator page
  const feed = document.querySelector("#posts-container");
  if (feed) {
    const posts = [
      { title: "New Art Tutorial", content: "Learn shading techniques with me!" },
      { title: "Behind the Scenes", content: "Here’s how I prepare my sketches." },
      { title: "Q&A Session", content: "Answering your top questions this week." }
    ];

    posts.forEach(post => {
      const div = document.createElement("div");
      div.className = "post";
      div.innerHTML = `<h4>${post.title}</h4><p>${post.content}</p>`;
      feed.appendChild(div);
    });
  }
});