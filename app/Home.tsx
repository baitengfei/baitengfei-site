import Image from "next/image";
import Link from "next/link";
import { getSortedPostsData } from "./lib/posts";

const projects = [
  {
    name: "Coffee Atlas",
    description: "通过互动时间轴和世界地图，探索咖啡的传播与冲煮工具演化。",
    status: "Live · Web",
    href: "https://coffeeatlas.wiki",
    image: null,
  },
  {
    name: "LightMove",
    description: "用 iPhone 自动记录俯卧撑、深蹲和平板支撑。",
    status: "Available · iOS",
    href: "/blog/lightmove-a-small-product-grown-from-real-needs",
    image: "/LightMoveIcon.png",
  },
  {
    name: "BabyMoment",
    description: "更简单地记录宝宝的喂养、睡眠和日常变化。",
    status: "Available · iOS",
    href: "/blog/babymoments-development-notes",
    image: "/BabyMomentsIcon.png",
  },
  {
    name: "Escape Room Game",
    description: "一个包含完整解谜流程的经典密室逃脱游戏模板。",
    status: "Open source",
    href: "https://github.com/baitengfei/EscapeRoomGame",
    image: null,
  },
];

function formatDate(date?: string) {
  return date ? date.replaceAll("-", ".") : "";
}

export default function Home() {
  const writings = getSortedPostsData()
    .filter(
      (post) =>
        !post.slug.toLowerCase().includes("privacy") &&
        !post.tags?.includes("services"),
    )
    .slice(0, 4);

  return (
    <div className="home-page">
      <header className="home-identity">
        <h1>白腾飞</h1>
        <p className="home-role">Product Builder</p>
      </header>

      <section className="home-about" aria-labelledby="about-heading">
        <div className="home-about-copy">
          <p className="home-section-label" id="about-heading">
            About
          </p>
          <p className="home-intro">
            <span>Product manager and builder</span>
            <br />
            with a background in smart devices, AI, and robotics.
          </p>
          <p className="home-now">
            Currently building products with AI and writing about
            products, robotics, and the ways technology enters everyday life.
          </p>
        </div>

        <Image
          src="/home-avatar-transparent.png"
          alt="白腾飞"
          width={180}
          height={180}
          priority
          className="home-avatar"
        />
      </section>

      <section className="home-section" aria-labelledby="writing-heading">
        <div className="home-section-heading">
          <h2 id="writing-heading">Writing</h2>
          <Link href="/blog" className="home-more-link">
            More writing <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="home-list">
          {writings.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="home-list-row writing-row"
            >
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span className="home-list-title">{post.title}</span>
              <span className="home-row-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-section" aria-labelledby="projects-heading">
        <div className="home-section-heading">
          <h2 id="projects-heading">Projects</h2>
          <Link href="/my-products" className="home-more-link">
            More projects <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="home-list project-list">
          {projects.map((project) => {
            const isExternal = project.href.startsWith("http");

            return (
              <Link
                key={project.name}
                href={project.href}
                className="home-list-row project-row"
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
              >
                <span className="project-mark" aria-hidden="true">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt=""
                      width={52}
                      height={52}
                    />
                  ) : (
                    <span>
                      {project.name
                        .split(" ")
                        .map((word) => word[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase()}
                    </span>
                  )}
                </span>
                <span className="project-copy">
                  <span className="home-list-title">{project.name}</span>
                  <span className="project-description">
                    {project.description}
                  </span>
                </span>
                <span className="project-status">{project.status}</span>
                <span className="home-row-arrow" aria-hidden="true">
                  ↗
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="home-section home-contact" aria-labelledby="contact-heading">
        <div className="home-section-heading">
          <h2 id="contact-heading">Contact</h2>
        </div>

        <nav className="contact-links" aria-label="联系方式">
          <a
            href="https://x.com/tengfeibai"
            target="_blank"
            rel="noopener noreferrer"
          >
            Twitter <span aria-hidden="true">↗</span>
          </a>
          <a
            href="https://github.com/baitengfei"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub <span aria-hidden="true">↗</span>
          </a>
          <a href="mailto:iterrybai@gmail.com">
            Email <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </section>

    </div>
  );
}
