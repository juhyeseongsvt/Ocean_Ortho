import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import coverAsset from "@/assets/under-the-ocean-cover.png.asset.json";
import { allAwards, awardGroups, hasAllNominees } from "@/lib/voting";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "โหวตรางวัลปีใหม่ 2027 | Under the Ocean: Into the Abyss" },
      {
        name: "description",
        content:
          "ร่วมโหวตรางวัลประจำปีของ General Orthopedics Ward ในงานปีใหม่ 2027 เลือกผู้เข้าชิงในแต่ละสาขา",
      },
      { property: "og:title", content: "โหวตรางวัลปีใหม่ 2027 | Under the Ocean: Into the Abyss" },
      {
        property: "og:description",
        content: "ร่วมโหวตรางวัลประจำปีของ General Orthopedics Ward ในงานปีใหม่ 2027",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VotingPage,
});

function VotingPage() {
  const [nominees, setNominees] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [adminNoticeVisible, setAdminNoticeVisible] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!hasAllNominees(nominees)) return;
    setSubmitted(true);
  }

  return (
    <main className="ocean-page">
      <div className="ocean-shell">
        <figure className="poster-frame">
          <img
            className="poster-image"
            src={coverAsset.url}
            alt="Under the Ocean: Into the Abyss — General Orthopedics Ward New Year 2027"
          />
        </figure>

        <header className="voting-intro">
          <h1 className="voting-title">ให้รางวัลประจำปี</h1>
          <p className="voting-intro-copy">เลือกผู้ชนะในแต่ละสาขา โหวตได้คนละ 1 ครั้ง</p>
        </header>

        <form className="voting-form" onSubmit={handleSubmit}>
          {awardGroups.map((group) => (
            <section className="award-group" key={group.id} aria-labelledby={`${group.id}-heading`}>
              <h2 className="branch-heading" id={`${group.id}-heading`}>
                {group.heading}
              </h2>
              {group.awards.map((award) => (
                <article className="award-card" key={award.id}>
                  <label className="award-title" htmlFor={`nominee-${award.id}`}>
                    {award.title}
                  </label>
                  {award.description ? <p className="award-description">{award.description}</p> : null}
                  <p className="award-instruction">พิมพ์ชื่อได้ 1 ชื่อเท่านั้น</p>
                  <Input
                    className="nominee-input"
                    id={`nominee-${award.id}`}
                    name={award.id}
                    placeholder={award.id === "popular-vote" ? "พิมพ์ชื่อคนที่คุณโหวต" : "พิมพ์ชื่อผู้เข้าชิง"}
                    value={nominees[award.id] ?? ""}
                    onChange={(event) =>
                      setNominees((current) => ({ ...current, [award.id]: event.target.value }))
                    }
                    disabled={submitted}
                    required
                  />
                </article>
              ))}
            </section>
          ))}

          <footer className="voting-footer">
            {submitted ? (
              <div className="vote-status" role="status">
                <CheckCircle2 aria-hidden="true" />
                <span>ขอบคุณที่ร่วมโหวต!</span>
              </div>
            ) : null}
            <Button className="submit-button" type="submit" disabled={submitted}>
              <Send aria-hidden="true" />
              {submitted ? "ส่งโหวตแล้ว" : "ส่งโหวต"}
            </Button>
            <Button
              className="results-link"
              type="button"
              variant="link"
              onClick={() => setAdminNoticeVisible((visible) => !visible)}
            >
              ดูผลโหวต (เฉพาะผู้ดูแล)
            </Button>
            {adminNoticeVisible ? (
              <p className="admin-status" role="status">
                หน้าผลโหวตสำหรับผู้ดูแล
              </p>
            ) : null}
            <span className="sr-only">แบบฟอร์มนี้มีทั้งหมด {allAwards.length} รางวัล</span>
          </footer>
        </form>
      </div>
    </main>
  );
}
