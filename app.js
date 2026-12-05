
/* =========================================
   UNIVERSE — APPLICATION ENGINE
   Frontend demonstration version 1.0
   ========================================= */

   "use strict";

   /* ---------- STORAGE ---------- */
   
   const STORAGE_KEY = "universe_demo_v1";
   
   function loadData() {
     try {
       return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
     } catch (error) {
       console.warn("Could not load saved data:", error);
       return {};
     }
   }
   
   function saveData() {
     try {
       localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
     } catch (error) {
       console.warn("Could not save data:", error);
       showToast("Your browser could not save this change.");
     }
   }
   
   const saved = loadData();
   
   const state = {
     accountId: saved.accountId || "",
  theme: saved.theme || "dark",
     name: saved.name || "UNIVERSE Student",
     role: saved.role || "Student",
     university: saved.university || "",
     programme: saved.programme || "",
     bio: saved.bio || "Your story in the university universe starts here.",
     joinedCommunities: Array.isArray(saved.joinedCommunities)
       ? saved.joinedCommunities
       : [],
     posts: Array.isArray(saved.posts) ? saved.posts : [],
     likedPosts: Array.isArray(saved.likedPosts) ? saved.likedPosts : []
   };
   
   /* ---------- DEMO CONTENT ---------- */
   
   const starterPosts = [
     {
       id: "starter-1",
       author: "UNIVERSE Community",
       initials: "U",
       university: "UNIVERSE",
       time: "2 hours ago",
       text: "Welcome to UNIVERSE — a place where students, lecturers, researchers and university communities can connect. Your university journey is bigger than the classroom. 🌍 #YourUniverse",
       likes: 128,
       comments: 18,
       category: "global"
     },
     {
       id: "starter-2",
       author: "Future Builders",
       initials: "F",
       university: "Technology Community",
       time: "5 hours ago",
       text: "The future belongs to people who keep learning, building and solving real problems. What are you working on this semester? 💡 #FutureLeaders",
       likes: 74,
       comments: 12,
       category: "communities"
     },
     {
       id: "starter-3",
       author: "Campus Conversations",
       initials: "C",
       university: "Student Life",
       time: "Yesterday",
       text: "University is more than lectures and examinations. It is about the people you meet, the ideas you discover and the experiences that shape who you become. #CampusLife",
       likes: 96,
       comments: 23,
       category: "university"
     }
   ];
   
   const communities = [
     {
       id: "tech",
       name: "Technology & Innovation",
       category: "Technology",
       icon: "⌘",
       members: 2450,
       description: "Explore software development, AI, engineering, technology and innovation."
     },
     {
       id: "business",
       name: "Entrepreneurs Network",
       category: "Business",
       icon: "↗",
       members: 1830,
       description: "Connect with ambitious founders, business students and future leaders."
     },
     {
       id: "study",
       name: "Study Together",
       category: "Academic",
       icon: "▤",
       members: 3200,
       description: "Share study strategies, learning resources and academic support."
     },
     {
       id: "creative",
       name: "Creative Universe",
       category: "Creative",
       icon: "✦",
       members: 960,
       description: "A home for photography, music, design, writing and creative expression."
     },
     {
       id: "research",
       name: "Research Circle",
       category: "Academic",
       icon: "⌕",
       members: 740,
       description: "Meet researchers and discover ideas, projects and academic discussions."
     },
     {
       id: "career",
       name: "Career & Leadership",
       category: "Business",
       icon: "◎",
       members: 1560,
       description: "Build professional skills, develop leadership and prepare for your career."
     },
     {
       id: "developers",
       name: "Student Developers",
       category: "Technology",
       icon: "</>",
       members: 1120,
       description: "Learn programming, build projects and collaborate with fellow developers."
     },
     {
       id: "arts",
       name: "Arts & Culture",
       category: "Creative",
       icon: "♫",
       members: 680,
       description: "Celebrate culture, performance, art and expression across campuses."
     },
     {
       id: "science",
       name: "Science Society",
       category: "Academic",
       icon: "⚗",
       members: 910,
       description: "Explore scientific ideas, discoveries and learning opportunities."
     }
   ];
   
   const events = [
     {
       day: "22",
       month: "NOV",
       title: "Innovation & Technology Forum",
       category: "Technology",
       location: "Accra, Ghana",
       description: "A demonstration event for students interested in technology and innovation.",
       icon: "✧"
     },
     {
       day: "25",
       month: "NOV",
       title: "Student Leadership Exchange",
       category: "Leadership",
       location: "Online community",
       description: "A proposed space for student leaders to exchange ideas and experiences.",
       icon: "◎"
     },
     {
       day: "30",
       month: "NOV",
       title: "Research & Ideas Showcase",
       category: "Research",
       location: "University community",
       description: "An opportunity to explore student research and academic interests.",
       icon: "⌕"
     }
   ];
   
   let activeFeed = "global";
   let activeCommunityCategory = "All";
   let toastTimer = null;
   
   /* ---------- UTILITIES ---------- */
   
   function escapeHTML(value) {
     return String(value).replace(/[&<>"']/g, character => {
       const entities = {
         "&": "&amp;",
         "<": "&lt;",
         ">": "&gt;",
         '"': "&quot;",
         "'": "&#039;"
       };
       return entities[character];
     });
   }
   
   function showToast(message) {
     const toast = document.getElementById("toast");
   
     if (!toast) return;
   
     toast.textContent = message;
     toast.classList.add("show");
   
     clearTimeout(toastTimer);
   
     toastTimer = setTimeout(() => {
       toast.classList.remove("show");
     }, 2800);
   }
   
   function getInitials(name) {
     const words = String(name).trim().split(/\s+/);
   
     if (!words[0]) return "U";
   
     return words.length > 1
       ? (words[0][0] + words[1][0]).toUpperCase()
       : words[0].slice(0, 1).toUpperCase();
   }
   
   function allPosts() {
     return [...state.posts, ...starterPosts];
   }
   
   /* ---------- THEME ---------- */
   
   function applyTheme(theme) {
     state.theme = theme === "light" ? "light" : "dark";
   
     document.documentElement.dataset.theme = state.theme;
   
     const themeColor = document.querySelector('meta[name="theme-color"]');
   
     if (themeColor) {
       themeColor.setAttribute(
         "content",
         state.theme === "dark" ? "#0d0d0f" : "#f6f6f8"
       );
     }
   
     document.querySelectorAll("[data-theme-choice]").forEach(button => {
       button.classList.toggle(
         "selected",
         button.dataset.themeChoice === state.theme
       );
     });
   
     saveData();
   }
   
   document.querySelectorAll("[data-theme-choice]").forEach(button => {
     button.addEventListener("click", () => {
       applyTheme(button.dataset.themeChoice);
       showToast(
         state.theme === "dark"
           ? "Dark Gold Luxury theme activated."
           : "Clean White theme activated."
       );
     });
   });
   
   /* ---------- NAVIGATION ---------- */
   
   const pageNames = {
     home: "Overview",
     feed: "Universe Social",
     communities: "Communities",
     messages: "Messages",
     academics: "Academics",
     events: "Events & Campus",
     research: "Research",
     careers: "Careers",
     ai: "Universe AI",
     profile: "My Profile",
     settings: "Settings"
   };
   
   function navigateTo(pageName) {
     if (!pageNames[pageName]) return;
   
     document.querySelectorAll(".page").forEach(page => {
       page.classList.remove("active");
     });
   
     const selectedPage = document.getElementById(`page-${pageName}`);
   
     if (selectedPage) {
       selectedPage.classList.add("active");
     }
   
     document.querySelectorAll(".nav-item").forEach(button => {
       button.classList.toggle(
         "active",
         button.dataset.page === pageName
       );
     });
   
     document.getElementById("pageBreadcrumb").textContent =
       pageNames[pageName];
   
     document.getElementById("sidebar").classList.remove("open");
   
     window.scrollTo({ top: 0, behavior: "smooth" });
   }
   
   document.addEventListener("click", event => {
     const pageButton = event.target.closest("[data-page]");
   
     if (pageButton) {
       navigateTo(pageButton.dataset.page);
     }
   });
   
   /* ---------- MOBILE MENU ---------- */
   
   document.getElementById("menuToggle").addEventListener("click", () => {
     document.getElementById("sidebar").classList.toggle("open");
   });
   
   document.addEventListener("click", event => {
     const sidebar = document.getElementById("sidebar");
     const menuButton = document.getElementById("menuToggle");
   
     if (
       window.innerWidth <= 900 &&
       sidebar.classList.contains("open") &&
       !sidebar.contains(event.target) &&
       !menuButton.contains(event.target)
     ) {
       sidebar.classList.remove("open");
     }
   });
   
   /* ---------- MODALS ---------- */
   
   function openModal(id) {
     const modal = document.getElementById(id);
   
     if (!modal) return;
   
     modal.classList.add("open");
     modal.setAttribute("aria-hidden", "false");
   
     const firstInput = modal.querySelector("input, textarea, select");
   
     if (firstInput) {
       setTimeout(() => firstInput.focus(), 100);
     }
   }
   
   function closeModal(id) {
     const modal = document.getElementById(id);
   
     if (!modal) return;
   
     modal.classList.remove("open");
     modal.setAttribute("aria-hidden", "true");
   }
   
   document.querySelectorAll("[data-close]").forEach(button => {
     button.addEventListener("click", () => {
       closeModal(button.dataset.close);
     });
   });
   
   document.querySelectorAll(".modal-backdrop").forEach(modal => {
     modal.addEventListener("click", event => {
       if (event.target === modal) {
         closeModal(modal.id);
       }
     });
   });
   
   document.addEventListener("keydown", event => {
     if (event.key === "Escape") {
       document.querySelectorAll(".modal-backdrop.open").forEach(modal => {
         closeModal(modal.id);
       });
     }
   });
   
   /* ---------- CREATE POST ---------- */
   
   document.getElementById("openPostButton").addEventListener("click", () => {
     openModal("postModal");
   });
   
   document.getElementById("openPostButton2").addEventListener("click", () => {
     openModal("postModal");
   });
   
   document.getElementById("postPrompt").addEventListener("click", () => {
     openModal("postModal");
   });
   
   document.getElementById("postForm").addEventListener("submit", event => {
     event.preventDefault();
   
     const text = document.getElementById("postText").value.trim();
   
     if (!text) {
       showToast("Write something before publishing.");
       return;
     }
   
     const newPost = {
       id: `post-${Date.now()}`,
       author: state.name,
       initials: getInitials(state.name),
       university: state.university || "UNIVERSE Member",
       time: "Just now",
       text,
       likes: 0,
       comments: 0,
       category: activeFeed
     };
   
     state.posts.unshift(newPost);
   
     saveData();
     renderPosts();
     renderHomeFeed();
   
     document.getElementById("postText").value = "";
   
     closeModal("postModal");
     navigateTo("feed");
   
     showToast("Your demo post has been published.");
   });
   
   /* ---------- SOCIAL FEED ---------- */
   
   function renderPosts() {
     const container = document.getElementById("socialFeed");
   
     let posts = allPosts();
   
     if (activeFeed !== "global") {
       posts = posts.filter(post => {
         return post.category === activeFeed || post.category === "global";
       });
     }
   
     if (posts.length === 0) {
       container.innerHTML = `
         <div class="empty-state">
           <div class="empty-icon">◉</div>
           <h2>No posts yet</h2>
           <p>Be the first to start a conversation in this space.</p>
         </div>
       `;
       return;
     }
   
     container.innerHTML = posts.map(post => {
       const liked = state.likedPosts.includes(post.id);
   
       return `
         <article class="post-card" data-post-id="${escapeHTML(post.id)}">
           <div class="post-author">
             <div class="avatar avatar-gold small-avatar">
               ${escapeHTML(post.initials || "U")}
             </div>
             <div class="post-author-info">
               <strong>${escapeHTML(post.author)}</strong>
               <span>${escapeHTML(post.university)} · ${escapeHTML(post.time)}</span>
             </div>
             <button class="post-menu" aria-label="Post options">···</button>
           </div>
   
           <div class="post-content">${escapeHTML(post.text).replace(
             /(#\w+)/g,
             '<span class="post-tag">$1</span>'
           )}</div>
   
           <div class="post-actions">
             <button class="post-action ${liked ? "liked" : ""}"
               data-action="like" data-id="${escapeHTML(post.id)}">
               ${liked ? "♥" : "♡"} ${Number(post.likes) + (liked ? 1 : 0)} Likes
             </button>
   
             <button class="post-action" data-action="comment"
               data-id="${escapeHTML(post.id)}">
               ◯ ${Number(post.comments)} Comments
             </button>
   
             <button class="post-action" data-action="share"
               data-id="${escapeHTML(post.id)}">
               ↗ Share
             </button>
           </div>
         </article>
       `;
     }).join("");
   }
   
   document.querySelectorAll("[data-feed]").forEach(button => {
     button.addEventListener("click", () => {
       activeFeed = button.dataset.feed;
   
       document.querySelectorAll("[data-feed]").forEach(tab => {
         tab.classList.toggle("active", tab === button);
       });
   
       renderPosts();
     });
   });
   
   document.getElementById("socialFeed").addEventListener("click", async event => {
     const button = event.target.closest("[data-action]");
   
     if (!button) return;
   
     const action = button.dataset.action;
     const id = button.dataset.id;
   
     if (action === "like") {
       if (state.likedPosts.includes(id)) {
         state.likedPosts = state.likedPosts.filter(item => item !== id);
       } else {
         state.likedPosts.push(id);
       }
   
       saveData();
       renderPosts();
     }
   
     if (action === "comment") {
       showToast("Real commenting will be added with the backend.");
     }
   
     if (action === "share") {
       const post = allPosts().find(item => item.id === id);
   
       if (!post) return;
   
       const shareText = `${post.author}: ${post.text}`;
   
       try {
         if (navigator.share) {
           await navigator.share({ text: shareText });
         } else if (navigator.clipboard) {
           await navigator.clipboard.writeText(shareText);
           showToast("Post copied to clipboard.");
         } else {
           showToast("Sharing is not available in this browser.");
         }
       } catch (error) {
         if (error.name !== "AbortError") {
           showToast("Unable to share this post.");
         }
       }
     }
   });
   
   function renderHomeFeed() {
     const container = document.getElementById("homeFeed");
   
     container.innerHTML = allPosts().slice(0, 3).map(post => `
       <div class="mini-post">
         <div class="avatar avatar-gold small-avatar">
           ${escapeHTML(post.initials || "U")}
         </div>
         <div class="mini-post-content">
           <strong>${escapeHTML(post.author)}</strong>
           <small>${escapeHTML(post.time)}</small>
           <p>${escapeHTML(post.text.slice(0, 115))}${post.text.length > 115 ? "..." : ""}</p>
         </div>
       </div>
     `).join("");
   }
   
   /* ---------- COMMUNITIES ---------- */
   
   function renderCommunities() {
     const container = document.getElementById("communityGrid");
   
     const filtered = communities.filter(community => {
       return activeCommunityCategory === "All" ||
         community.category === activeCommunityCategory;
     });
   
     container.innerHTML = filtered.map(community => {
       const joined = state.joinedCommunities.includes(community.id);
   
       return `
         <article class="community-card">
           <div class="community-card-top">
             <span class="community-card-icon">${escapeHTML(community.icon)}</span>
             <span class="category-pill">${escapeHTML(community.category)}</span>
           </div>
           <h3>${escapeHTML(community.name)}</h3>
           <p>${escapeHTML(community.description)}</p>
           <div class="community-card-bottom">
             <span class="member-count">
               ${community.members.toLocaleString()} members
             </span>
             <button class="join-button ${joined ? "joined" : ""}"
               data-join="${escapeHTML(community.id)}">
               ${joined ? "✓ Joined" : "＋ Join"}
             </button>
           </div>
         </article>
       `;
     }).join("");
   
     document.getElementById("communityStat").textContent =
       state.joinedCommunities.length;
   }
   
   document.querySelectorAll("[data-category]").forEach(button => {
     button.addEventListener("click", () => {
       activeCommunityCategory = button.dataset.category;
   
       document.querySelectorAll("[data-category]").forEach(tab => {
         tab.classList.toggle("active", tab === button);
       });
   
       renderCommunities();
     });
   });
   
   document.getElementById("communityGrid").addEventListener("click", event => {
     const button = event.target.closest("[data-join]");
   
     if (!button) return;
   
     const id = button.dataset.join;
   
     if (state.joinedCommunities.includes(id)) {
       state.joinedCommunities = state.joinedCommunities.filter(
         communityId => communityId !== id
       );
   
       showToast("You left the community.");
     } else {
       state.joinedCommunities.push(id);
       showToast("You joined the community in this demo.");
     }
   
     saveData();
     renderCommunities();
     renderSuggestedCommunities();
   });
   
   function renderSuggestedCommunities() {
     const container = document.getElementById("suggestedCommunities");
   
     container.innerHTML = communities.slice(0, 3).map(community => `
       <div class="suggested-community">
         <div class="community-symbol">${escapeHTML(community.icon)}</div>
         <div>
           <strong>${escapeHTML(community.name)}</strong>
           <small>${community.members.toLocaleString()} members</small>
         </div>
       </div>
     `).join("");
   }
   
   /* ---------- EVENTS ---------- */
   
   function renderEvents() {
     const container = document.getElementById("eventsGrid");
   
     container.innerHTML = events.map(event => `
       <article class="event-card">
         <div class="event-art">${escapeHTML(event.icon)}</div>
         <div class="event-card-body">
           <span class="category-pill">${escapeHTML(event.category)}</span>
           <h3>${escapeHTML(event.title)}</h3>
           <p>${escapeHTML(event.description)}</p>
           <div class="event-meta">
             <span>▦ ${escapeHTML(event.day)} ${escapeHTML(event.month)} 2026</span>
             <span>⌖ ${escapeHTML(event.location)}</span>
           </div>
         </div>
       </article>
     `).join("");
   
     document.getElementById("homeEvents").innerHTML =
       events.slice(0, 3).map(event => `
         <div class="event-item">
           <div class="event-date">
             <strong>${escapeHTML(event.day)}</strong>
             <small>${escapeHTML(event.month)}</small>
           </div>
           <div class="event-copy">
             <strong>${escapeHTML(event.title)}</strong>
             <span>${escapeHTML(event.location)}</span>
           </div>
         </div>
       `).join("");
   }
   
   /* ---------- UNIVERSITY CONNECTION ---------- */
   
   function openUniversityModal() {
     document.getElementById("userRole").value = state.role;
     document.getElementById("universitySelect").value = state.university;
     document.getElementById("programmeInput").value = state.programme;
     document.getElementById("displayNameInput").value =
       state.name === "UNIVERSE Student" ? "" : state.name;
   
     openModal("universityModal");
   }
   
   document.getElementById("connectUniversityButton").addEventListener(
     "click",
     openUniversityModal
   );
   
   document.getElementById("settingsConnectButton").addEventListener(
     "click",
     openUniversityModal
   );
   
   document.getElementById("universityForm").addEventListener("submit", event => {
     event.preventDefault();
   
     const role = document.getElementById("userRole").value;
     const university = document.getElementById("universitySelect").value;
     const programme = document.getElementById("programmeInput").value.trim();
     const name = document.getElementById("displayNameInput").value.trim();
   
     if (!university || !name) {
       showToast("Please complete the required fields.");
       return;
     }
   
     state.role = role;
     state.university = university;
     state.programme = programme;
     state.name = name;
   
     saveData();
     updateProfileDisplay();
   
     closeModal("universityModal");
   
     showToast("Your demo details have been saved locally.");
   });
   
   /* ---------- PROFILE ---------- */
   
   function updateProfileDisplay() {
     const initials = getInitials(state.name);
     const universityText = state.university || "Connect your university";
   
     document.getElementById("sidebarUserName").textContent = state.name;
     document.getElementById("sidebarUniversity").textContent = universityText;
   
     document.getElementById("topbarProfile").textContent = initials;
     document.getElementById("profileAvatar").textContent = initials;
   
     document.getElementById("profileDisplayName").textContent = state.name;
     document.getElementById("profileDisplayRole").textContent =
       `${state.role} · ${state.university || "University not connected"}`;
   
     document.getElementById("profileBio").textContent = state.bio;
   
     document.getElementById("infoName").textContent = state.name;
     document.getElementById("infoRole").textContent = state.role;
     document.getElementById("infoUniversity").textContent =
       state.university || "Not connected";
     document.getElementById("infoProgramme").textContent =
       state.programme || "Not added";
   
     document.getElementById("settingsUniversityName").textContent =
       state.university || "No university connected";
   }
   
   document.getElementById("editProfileButton").addEventListener("click", () => {
     document.getElementById("editName").value = state.name;
     document.getElementById("editBio").value = state.bio;
   
     openModal("profileModal");
   });
   
   document.getElementById("profileForm").addEventListener("submit", event => {
     event.preventDefault();
   
     const name = document.getElementById("editName").value.trim();
     const bio = document.getElementById("editBio").value.trim();
   
     if (!name) {
       showToast("Please enter your display name.");
       return;
     }
   
     state.name = name;
     state.bio = bio || "Your story in the university universe starts here.";
   
     saveData();
     updateProfileDisplay();
   
     closeModal("profileModal");
     showToast("Your profile has been updated.");
   });
   
   document.getElementById("topbarProfile").addEventListener("click", () => {
     navigateTo("profile");
   });
   
   /* ---------- UNIVERSE AI DEMONSTRATION ---------- */
   
   const aiResponses = [
     {
       keywords: ["study", "exam", "learn", "academic"],
       answer: "A useful study plan starts with clear goals. List your courses, identify the topics you find difficult, divide them into manageable sessions and review your progress every week. In the full UNIVERSE platform, your academic timetable and tasks could be connected here."
     },
     {
       keywords: ["community", "group", "people", "connect"],
       answer: "Start by exploring communities that match your interests. You might find technology groups, academic societies, creative communities or entrepreneurship networks. Choose a community, participate respectfully and contribute something valuable."
     },
     {
       keywords: ["career", "job", "internship", "work"],
       answer: "Build your career before graduation. Develop practical skills, create projects that demonstrate your abilities, prepare a professional CV, seek mentors and look for internship opportunities. A strong portfolio can help employers understand what you can actually do."
     },
     {
       keywords: ["university", "campus", "universe"],
       answer: "UNIVERSE is designed to bring university communities together. The long-term vision includes social networking, academic tools, campus services, research collaboration, career opportunities and AI assistance in one connected ecosystem."
     },
     {
       keywords: ["hello", "hi", "hey"],
       answer: "Hello! Welcome to your UNIVERSE. What would you like to learn, build or explore today?"
     }
   ];
   
   function getAIResponse(message) {
     const normalized = message.toLowerCase();
   
     const match = aiResponses.find(item =>
       item.keywords.some(keyword => normalized.includes(keyword))
     );
   
     if (match) return match.answer;
   
     return "That's an interesting question. In the full UNIVERSE platform, the AI assistant is intended to help with academic planning, university information, career development, student support and learning. This prototype uses demonstration responses only. It is not connected to a live AI model yet.";
   }
   
   function addAIMessage(message, isUser = false) {
     const container = document.getElementById("aiMessages");
     const messageElement = document.createElement("div");
   
     messageElement.className = `ai-message ${
       isUser ? "user-message" : "assistant-message"
     }`;
   
     const avatar = document.createElement("span");
     avatar.className = "message-avatar";
     avatar.textContent = isUser ? getInitials(state.name) : "✧";
   
     const content = document.createElement("div");
   
     const title = document.createElement("strong");
     title.textContent = isUser ? state.name : "Universe AI";
   
     const paragraph = document.createElement("p");
     paragraph.textContent = message;
   
     content.append(title, paragraph);
     messageElement.append(avatar, content);
     container.appendChild(messageElement);
   
     container.scrollTop = container.scrollHeight;
   }
   
   document.getElementById("aiForm").addEventListener("submit", event => {
     event.preventDefault();
   
     const input = document.getElementById("aiInput");
     const message = input.value.trim();
   
     if (!message) return;
   
     addAIMessage(message, true);
     input.value = "";
   
     setTimeout(() => {
       addAIMessage(getAIResponse(message));
     }, 450);
   });
   
   document.querySelectorAll(".suggestion-chip").forEach(button => {
     button.addEventListener("click", () => {
       const message = button.textContent.trim();
   
       addAIMessage(message, true);
   
       setTimeout(() => {
         addAIMessage(getAIResponse(message));
       }, 450);
     });
   });
   
   /* ---------- SEARCH ---------- */
   
   const searchInput = document.getElementById("globalSearch");
   
   searchInput.addEventListener("keydown", event => {
     if (event.key !== "Enter") return;
   
     const query = searchInput.value.trim().toLowerCase();
   
     if (!query) return;
   
     const matchingCommunity = communities.find(community =>
       community.name.toLowerCase().includes(query) ||
       community.description.toLowerCase().includes(query)
     );
   
     const matchingPost = allPosts().find(post =>
       post.text.toLowerCase().includes(query) ||
       post.author.toLowerCase().includes(query)
     );
   
     if (matchingCommunity) {
       activeCommunityCategory = "All";
   
       document.querySelectorAll("[data-category]").forEach(button => {
         button.classList.toggle(
           "active",
           button.dataset.category === "All"
         );
       });
   
       renderCommunities();
       navigateTo("communities");
       showToast(`Found community: ${matchingCommunity.name}`);
     } else if (matchingPost) {
       activeFeed = "global";
   
       document.querySelectorAll("[data-feed]").forEach(button => {
         button.classList.toggle(
           "active",
           button.dataset.feed === "global"
         );
       });
   
       renderPosts();
       navigateTo("feed");
       showToast("A matching post was found.");
     } else {
       showToast("No matching demo results found.");
     }
   });
   
   document.addEventListener("keydown", event => {
     if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
       event.preventDefault();
       searchInput.focus();
     }
   });
   
   /* ---------- NOTIFICATIONS ---------- */
   
   document.getElementById("notificationButton").addEventListener("click", () => {
     showToast("You are all caught up. Notifications are a planned feature.");
   });
   
   /* ---------- START APPLICATION ---------- */
   
   function initialiseApp() {
     applyTheme(state.theme);
   
     updateProfileDisplay();
   
     renderPosts();
     renderHomeFeed();
     renderCommunities();
     renderSuggestedCommunities();
     renderEvents();
   
     navigateTo("home");
   
     console.log(
       "%cUNIVERSE",
       "font-size:24px;font-weight:bold;color:#d8b66b;"
     );
   
     console.log(
       "UNIVERSE frontend prototype loaded successfully."
     );
   }
   
   initialiseApp();

/* ---------- ACCOUNT (added by the Nhost merge) ---------- */
export function setAccount(user) {
  if (!user) return;
  if (state.accountId !== user.id) {
    // A different account on this browser: start with fresh demo data.
    state.accountId = user.id;
    state.name = user.displayName || "UNIVERSE Student";
    state.role = "Student";
    state.university = "";
    state.programme = "";
    state.bio = "Your story in the university universe starts here.";
    state.joinedCommunities = [];
    state.posts = [];
    state.likedPosts = [];
    saveData();
    updateProfileDisplay();
    renderPosts();
    renderHomeFeed();
    renderCommunities();
    renderSuggestedCommunities();
  }
}
   