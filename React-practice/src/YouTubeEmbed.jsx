import React from "react";

const YouTubeEmbed = () => {
//   const videoId = "dQw4w9WgXcQ"; // Replace this with your actual YouTube video ID

  const embedUrl = `https://www.youtube.com/embed/0za3kQ1q1mk?si=0wAHZfHCbMD93NFM`;

//   <iframe width="560" height="315" src="https://www.youtube.com/embed/0za3kQ1q1mk?si=0wAHZfHCbMD93NFM" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

  return (
    <div style={styles.container}>
      <h2>Watch Video</h2>
      <div style={styles.videoWrapper}>
        <iframe
          src={embedUrl}
          title="Embedded YouTube Video"
          allow="autoplay; encrypted-media"
          allowFullScreen
          style={styles.iframe}
        ></iframe>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "800px",
    margin: "auto",
    padding: "20px",
  },
  videoWrapper: {
    position: "relative",
    paddingBottom: "56.25%", // 16:9 aspect ratio
    height: 0,
    overflow: "hidden",
    backgroundColor: "#000",
  },
  iframe: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    border: "none",
  },
};

export default YouTubeEmbed;
