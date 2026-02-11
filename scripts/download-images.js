const fs = require("fs");
const path = require("path");
const https = require("https");

const root = "c:\\Users\\Administrator\\OneDrive\\Desktop\\funnel";
const target = path.join(root, "assets", "images");

const images = [
  {
    name: "hero.jpg",
    url: "https://images.pexels.com/photos/6594782/pexels-photo-6594782.jpeg?auto=compress&cs=tinysrgb&w=1400",
  },
  {
    name: "strip-1.jpg",
    url: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    name: "strip-2.jpg",
    url: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    name: "strip-3.jpg",
    url: "https://images.pexels.com/photos/3184637/pexels-photo-3184637.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    name: "strip-4.jpg",
    url: "https://images.pexels.com/photos/6594782/pexels-photo-6594782.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    name: "strip-5.jpg",
    url: "https://images.pexels.com/photos/7437499/pexels-photo-7437499.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    name: "strip-6.jpg",
    url: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    name: "benefits.jpg",
    url: "https://images.pexels.com/photos/7437499/pexels-photo-7437499.jpeg?auto=compress&cs=tinysrgb&w=1400",
  },
  {
    name: "thank-you.jpg",
    url: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    name: "booking.jpg",
    url: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    name: "training.gif",
    url: "https://media.giphy.com/media/3o7qE1YN7aBOFPRw8E/giphy.gif",
  },
];

const download = (url, dest) =>
  new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https
      .get(url, (res) => {
        if (res.statusCode !== 200) {
          reject(new Error(`Failed to download ${url}: ${res.statusCode}`));
          return;
        }
        res.pipe(file);
        file.on("finish", () => file.close(resolve));
      })
      .on("error", (err) => {
        fs.unlink(dest, () => reject(err));
      });
  });

const run = async () => {
  fs.mkdirSync(target, { recursive: true });
  for (const img of images) {
    const out = path.join(target, img.name);
    console.log(`Downloading ${img.name}...`);
    await download(img.url, out);
  }
  console.log(`Done. Images saved to ${target}`);
};

run().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
