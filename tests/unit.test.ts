import { expect, it, vi, afterEach } from "vitest";
import * as local from "../content/data";
import { merge, schema, status } from "../lib/model";
import { repositories, parseFeed } from "../lib/sources";
import { load } from "../lib/data";
afterEach(() => vi.unstubAllEnvs());
it("loads local content without CMS or external requests", async () => {
  vi.stubEnv("OFFLINE", "1");
  const data = await load();
  expect(data.project.map((p) => p.name)).toEqual([
    "Luku Safi Laundromat Management System",
    "DBBackup",
    "URL Shortener",
    "Masqany",
  ]);
  expect(data.settings.topics).toEqual([
    "Software Engineering",
    "Content Creation",
  ]);
  expect(data.article).toHaveLength(8);
  expect(schema.parse({ ...local, employment: [] }).employment).toEqual([]);
});
it("preserves original publication dates and canonical editorial overrides", () => {
  const [first, last] = schema.parse(local).article;
  expect(
    merge([
      last,
      first,
      { ...first, url: first.url + "?source=rss", date: "2027-01-01" },
    ]),
  ).toEqual([first, last]);
});
it("reads single Medium items and refuses DTDs", () => {
  const xml =
    "<rss><channel><item><title><![CDATA[Title]]></title><link>https://medium.com/a?source=rss</link><pubDate>Mon, 03 Aug 2020 00:00:00 GMT</pubDate></item></channel></rss>";
  expect(parseFeed(xml)[0]).toMatchObject({
    title: "Title",
    date: "2020-08-03",
    url: "https://medium.com/a",
  });
  expect(() => parseFeed("<!DOCTYPE rss>" + xml)).toThrow();
});
it("handles expiry at month end", () => {
  expect(status("2028-01", new Date("2028-01-31"))).toBe("Active");
  expect(status("2028-01", new Date("2028-02-01"))).toBe("Expired");
});
it("keeps curated data on rate limit or network failure", async () => {
  vi.stubEnv("OFFLINE", "");
  const d = schema.parse(local);
  for (const request of [
    async () => new Response(null, { status: 403 }),
    async () => {
      throw Error();
    },
  ])
    expect(await repositories(d, request)).toEqual(d.project);
});
it("only requests the curated projects and rejects private, archived and forked results", async () => {
  vi.stubEnv("OFFLINE", "");
  const d = schema.parse(local);
  d.project.push({
    ...d.project[0],
    url: "https://github.com/LiveServers/DigitalAttendance",
  });
  d.settings.exclude = ["LiveServers/Masqany"];
  const request = vi.fn(async (input: RequestInfo | URL) => {
    const url = String(input).replace("api.github.com/repos", "github.com");
    return Response.json({
      name: "repo",
      html_url: url,
      private: url.endsWith("dbbackup"),
      fork: url.endsWith("python"),
      archived: true,
      description: null,
      language: null,
      stargazers_count: 0,
      pushed_at: null,
    });
  });
  expect(await repositories(d, request)).toEqual([]);
  expect(request).toHaveBeenCalledTimes(3);
});
it("keeps manual descriptions and updates approved organization projects only", async () => {
  vi.stubEnv("OFFLINE", "");
  const d = schema.parse(local),
    first = d.project[0];
  const request = vi.fn(async (input: RequestInfo | URL) => {
    if (!String(input).endsWith(first.url.slice(19).toLowerCase()))
      return Response.json([]);
    return Response.json({
      name: "repo",
      private: false,
      fork: false,
      archived: false,
      description: "override",
      language: "JavaScript",
      stargazers_count: 4,
      pushed_at: "2026-03-15T00:00:00Z",
      html_url: first.url,
    });
  });
  expect((await repositories(d, request))[0]).toMatchObject({
    ...first,
    stars: 4,
    updated: "2026-03-15",
  });
  expect(
    request.mock.calls.some(([url]) => String(url).includes("/orgs/")),
  ).toBe(false);
});
it("shows both Safaricom roles for new and previously seeded timelines", () => {
  const job = schema
    .parse(local)
    .employment.find((j) => j.name === "Safaricom PLC")!;
  expect(job).toMatchObject({
    role: "Frontend Chapter Lead",
    period: "May 2023 – Jul 2024",
    previousRole: "Software Engineer 1",
    previousPeriod: "Jun 2021 – Apr 2023",
    tenure: "Jun 2021 – Jul 2024 · 3 years 2 months",
  });
  const legacy = {
    name: job.name,
    role: job.role,
    period: job.period,
    details:
      "Previously Software Engineer 1 (Jun 2021 – Apr 2023). " + job.details,
  };
  expect(
    schema.parse({ ...local, employment: [legacy] }).employment[0],
  ).toEqual(job);
});
