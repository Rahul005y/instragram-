const reels = [
  {
    id: 1,
    username: "Anamika",
    video: "https://videos.pexels.com/video-files/3015510/3015510-hd_1080_1920_30fps.mp4",
    userProfile: "https://randomuser.me/api/portraits/women/65.jpg",
    likeCount: 20600,
    isLiked: false,
    commentCount: 200,
    shareCount: 2050,
    isFollowed: false
  },
  {
    id: 2,
    username: "Rahul",
    video: "https://videos.pexels.com/video-files/857195/857195-hd_1080_1920_30fps.mp4",
    userProfile: "https://randomuser.me/api/portraits/men/32.jpg",
    likeCount: 15400,
    isLiked: true,
    commentCount: 340,
    shareCount: 1800,
    isFollowed: true
  },
  {
    id: 3,
    username: "Neha",
    video: "https://videos.pexels.com/video-files/2795404/2795404-hd_1080_1920_30fps.mp4",
    userProfile: "https://randomuser.me/api/portraits/women/22.jpg",
    likeCount: 9800,
    isLiked: false,
    commentCount: 120,
    shareCount: 760,
    isFollowed: false
  },
  {
    id: 4,
    username: "Aman",
    video: "https://videos.pexels.com/video-files/3569294/3569294-hd_1080_1920_30fps.mp4",
    userProfile: "https://randomuser.me/api/portraits/men/44.jpg",
    likeCount: 25000,
    isLiked: true,
    commentCount: 560,
    shareCount: 4200,
    isFollowed: true
  },
  {
    id: 5,
    username: "Pooja",
    video: "https://videos.pexels.com/video-files/2849187/2849187-hd_1080_1920_30fps.mp4",
    userProfile: "https://randomuser.me/api/portraits/women/48.jpg",
    likeCount: 11300,
    isLiked: false,
    commentCount: 190,
    shareCount: 980,
    isFollowed: false
  },
  {
    id: 6,
    username: "Vikas",
    video: "https://videos.pexels.com/video-files/2799471/2799471-hd_1080_1920_30fps.mp4",
    userProfile: "https://randomuser.me/api/portraits/men/67.jpg",
    likeCount: 32000,
    isLiked: true,
    commentCount: 720,
    shareCount: 5600,
    isFollowed: true
  },
  {
    id: 7,
    username: "Sneha",
    video: "https://videos.pexels.com/video-files/2956995/2956995-hd_1080_1920_30fps.mp4",
    userProfile: "https://randomuser.me/api/portraits/women/11.jpg",
    likeCount: 8700,
    isLiked: false,
    commentCount: 95,
    shareCount: 450,
    isFollowed: false
  },
  {
    id: 8,
    username: "Rohit",
    video: "https://videos.pexels.com/video-files/1526909/1526909-hd_1080_1920_30fps.mp4",
    userProfile: "https://randomuser.me/api/portraits/men/29.jpg",
    likeCount: 19800,
    isLiked: true,
    commentCount: 310,
    shareCount: 2400,
    isFollowed: true
  },
  {
    id: 9,
    username: "Kriti",
    video: "https://videos.pexels.com/video-files/3040313/3040313-hd_1080_1920_30fps.mp4",
    userProfile: "https://randomuser.me/api/portraits/women/35.jpg",
    likeCount: 6700,
    isLiked: false,
    commentCount: 80,
    shareCount: 390,
    isFollowed: false
  },
  {
    id: 10,
    username: "Arjun",
    video: "https://videos.pexels.com/video-files/2794730/2794730-hd_1080_1920_30fps.mp4",
    userProfile: "https://randomuser.me/api/portraits/men/55.jpg",
    likeCount: 41000,
    isLiked: true,
    commentCount: 860,
    shareCount: 7200,
    isFollowed: true
  }
];



const allReels = document.getElementById("allReels");

reels.forEach(reel => {
  const reelDiv = document.createElement("div");
  reelDiv.className = "reel";

  const video = document.createElement("video");
  video.className = "img1";
  video.src = "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";
  video.muted = true;
  video.loop = true;
  video.autoplay = true;
  video.playsInline = true;

  const bottom = document.createElement("div");
  bottom.className = "bottom";

  const userDiv = document.createElement("div");
  userDiv.className = "user";

  const profile = document.createElement("img");
  profile.className = "img2";
  profile.src = reel.userProfile;

  const username = document.createElement("h4");
  username.textContent = reel.username;

  const followBtn = document.createElement("button");
  followBtn.textContent = reel.isFollowed ? "Following" : "Follow";

  userDiv.append(profile, username, followBtn);

  const caption = document.createElement("h3");
  caption.textContent = "Lorem ipsum dolor sit amet consectetur adipisicing.";

  bottom.append(userDiv, caption);

  const right = document.createElement("div");
  right.className = "right";
  right.innerHTML = `
    <div class="like">
      <h4><i class="${reel.isLiked ? "ri-heart-3-fill" : "ri-heart-3-line"}"></i></h4>
      <h6>${reel.likeCount}</h6>
    </div>
    <div class="comment">
      <h4><i class="ri-chat-3-line"></i></h4>
      <h6>${reel.commentCount}</h6>
    </div>
    <div class="share">
      <h4><i class="ri-share-forward-line"></i></h4>
      <h6>${reel.shareCount}</h6>
    </div>
  `;

  reelDiv.append(video, bottom, right);
  allReels.appendChild(reelDiv);
});
