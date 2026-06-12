import { useState, useCallback } from "react";

const BASE = "https://open.spotify.com/track/";
const IDS = [
"77oU2rjC5XbjQfNe3bD6so","47bXIv24jthL4vzZy3j7CY","040I32EKLxQrkuxQu1pqvT","4IvZLDtwBHmBmwgDIUbuwa","2ctvdKmETyOzPb2GiJJT53",
"4yqtwO7MQIIXqoiRBPHAgR","1gzIbdFnGJ226LTl0Cn2SX","3rQfYDjgpRy5LFlClpPQW9","294NusLyTV6cRxJVjCqxML","4NnWuGQujzWUEg0uZokO5M",
"4dk40nfaQav6b4ZsJ9OYUo","3GXSywNvYLAVUCtjMHkKDh","41dDygR3r7e926oGUXfrLt","6GnhWMhgJb7uyiiPEiEkDA","1SShxVVBeZBCY7WddnksPz",
"4tKGFmENO69tZR9ahgZu48","21qnJAMtzC6S5SESuqQLEK","4K1FN7JaYTCgjKOxyjkurf","6208B8Utmd2fTqgGMjeNr6","5uuJruktM9fMdN9Va0DUMl",
"5u6y4u5EgDv0peILf60H5t","608xszaAxVh4m7NcKJiAbF","5Wj1rJnCLpMHdLaxsFtJLs","3hJLKtTpgct9Y9wKww0BiR","6RZmhpvukfyeSURhf4kZ0d",
"2dgrYdgguVZKeCsrVb9XEs","29tKprMGnf4yxIhWmN0NHq","4LLHvfvE21JQFD9ZKVCbd0","6ub8sQIKHkyYK4KlB9gbxh","0dpusM1gM6ULx0QvjJctbT",
"72ahyckBJfTigJCFCviVN7","1x1XQqhBViz4opcpwc7FVs","2Qbio0c21NFhE2cRdVEWAk","6OylYIXrIH2E3hgg7Dqz5M","3p50PUgtBHM6rwUuD3RfFV",
"27IRo2rYeizhRMDaNVplNM","5W0MG8q8pKaMS2TAiSQXBN","0qtj507DWXEbfJpIxAMtB9","4msPRe3NEDVL6dsBcE7AhL","4yugZvBYaoREkJKtbG08Qr",
"1PehfITh0TTRx3LkDdV4h3","6m192NGYZHIbO5UBkkM4oN","0eEXcw3JLVXcRxYrVYMy68","3iNAdtlehRYGgYV6rt07IM","2Ih53XMg5O14LMI0CM3lA2",
"1vMGIZbIkpaLSagdF2ygcV","2LXISHBkx8FyoxCBkckh19","5hWLHFSmomXmeTXEE478My","4yYNvx3RsYVzomupaeoUhd","2Xb6wJYGi0QXwURw5WWvI5",
"7zp9FOU4cjFdGN1zdWTvcB","3qrEG6rQ9Qm72MNWeUKKiU","7lhkOb0VNnTlshwifCEoSr","62KeChWhY7Inuu8CPSHE3w","6mFkJmJqdDVQ1REhVfGgd1",
"11d9oUiwHuYt216EFA2tiz","2O07FF1DMc1oRDlkIo33FC","2g9LXMNIBCqmngHpH9nXv0","6LOZws7T3jqZz78unPgFF9","31tf1qEai5o5f4r66Kd0pU",
"76GlO5H5RT6g7y0gev86Nk","3L3G4XFQqtFe9a3azMacZ5","6zC7oFFBI3hYDMef0RWjcs","0I3q5fE6wg7LIfHGngUTnV","41bIQPBE1lFN0mmw6Lmssz",
"6pnwfWyaWjQiHCKTiZLItr","3Tsh9pjiJ5cvmuiZALdgVz","3e0FzZjTXOUtiJGSClOBrI","5tmrnhMxx39jnu3kjopMdP","3mRk3rjAh8cy9wVTb79mZ4",
"3qnRLQ0oitg7IpViUHNLG6","15CBbaxkmccGR3wChT4iTG","77x96TdWdkIia82QqU35SD","4YKAOXyqkKZ5gOZR0AmVMN","13v3siPyvy5TTEZYmGPPse",
"55AMcB2JAUr7wmM3Z9Vgqc","0qRR9d89hIS0MHRkQ0ejxX","44ZKnfWEkp7wPs035j4Tua","3CmHvyZQQAGkKkTjTBFWN6","1boXOL0ua7N2iCOUVI1p9F",
"3DBFOXJKitLKUjlyOCX7ow","7tBZa65xUKMMan9tIMPqbi","6Re2AwZUVlgBng04BZTauW","0vFOzaXqZHahrZp6enQwQb","0vMctOnb4YNIvbqgkbWNDy",
"0uWKzdUBXA1IAp7MlF92yh","7pv80uUHfocFqfTytu1MVi","5aJOyuvqhcCRpaUCubwXk9","4uOKFydzAejjSFqYbv1XPt","6VnpKLtfNH4Dk09YSGPSyR",
"209SbubR5uKaVzj5SeN42w","4iG2gAwKXsOcijVaVXzRPW","3TO7bbrUKrOSPGRTB5MeCz","0O3TAouZE4vL9dM5SyxgvH","33Qb1Pf6VyO4W5awaztybD",
"6e8Ou0wiqAzIpWb2eSxll8","6ACiYjq5Q7e6BlhZEHz7cd","6glsMWIMIxQ4BedzLqGVi4","0q21FNwES2bbtcduB6kjEU","5u4hhtZ7f4rWkMZEZcTKrH",
"1sai7MWjXTEe8vaBa4OEy1","2ZBnK2CGFK6jcagWrpyPzA","6aa4emYU5yVslynTksTR1Q","1Fec0QqIGljyAMYZ1UKJ0T","5n0CTysih20NYdT2S0Wpe8",
"4fnJmewCdmTfErfSYSysyM","06DPYEqSX1jMaxvnXNVshB","3Vby4nGmtbDo7HDJamOWkT","7p4vHnYXkxlzvfePJVpcTr","5le4sn0iMcnKU56bdmNzso",
"2aJDlirz6v2a4HREki98cP","70Znjq5VPKFrwlB7O26SWT","2dm13KtTfScU9ObCzYzGyS","7eqoqGkKwgOaWNNHx90uEZ","1Hv1VTm8zeOeybub15mA2R",
"2pLTc9cwF4GtCV6FqUvWps","52IuMfbQa9aqRPz2oYPAI8","7m97yKVzPpXV9Z4ezEziOD","1IqF5PUDUnaykHLs0RWbDO","5ZQ2slXNqImBi0SdomcjYN",
"3oQomOPRNQ5NVFUmLJHbAV","5MvrIaCv2YHEUBG95aakUL","6kopmMZiyLmw7h66uXcXR7","4c68Z9wLdHc36y3CNjwQKM","1zFbBrZmJr1Z49HYe84dBg",
"300DUx4tdtCdGEUXR032jA","6DIMM15oo3kxnCuVypaYGy","0WQiDwKJclirSYG9v5tayI","0Gt4nGWoATcQFL38a1NRao","5u9cuDcYdOpSRB7fAYXXdp",
"2i2gDpKKWjvnRTOZRhaPh2","7u0fz3V6cYeYTX91DMmIvQ","4OIMUs3KgUh77mjzJ8I5f9","2XOKoaCWziW0W14DPeY7XS","47FkzJm1bUaIc0OaGZvslL",
"6qZjm61s6u8Ead9sWxCDro","4sisv5YE8tWpi24sCzqDiC","7IzN1BfaQ8fmTHYPRPhNws","0qI1W6chJgvrSAzAkX9JBa","1sclUArXQoVsij2GdpuEEF",
"7oFiFPltiQTBqVutyiSwvE","73TxYZd0lBCVRrHawrAglA","1OubIZ0ARYCUq5kceYUQiO","4VIznE5GISZrFlTxFNE7Pc","0PV1TFUMTBrDETzW6KQulB",
"5psl7bZImUdYdKfajE2r2v","5TRPicyLGbAF2LGBFbHGvO","1p1b9LdLJ0REuFJX9mYtFX","2eRYuzlSOBk3HlMsCSOLPJ","6BiCjPFN5rM9JPy5eP5mCs",
"0xta6Gah3inmeHbj0e3F9a","10yBOZi6cIDeJOlb7Pbz1J","3Xls4cNOwy01dtrNXb1inG","2vl4TbiGkdTqD4UXnqTDhp","2AQzUTNoARvzd42LrWFddf",
"4kdnniHBTCnzaYXrnsweSf","6HSXNV0b4M4cLJ7ljgVVeh","67oyFnjJnn78fZP9KjeZx0","0FBdJP7yzvq88bG1keGgt4","0tNuJpBgtE65diL6Q8Q7fI",
"5euumi7eqEgmxvCIJw2pSp","1SvET7grrtsHT0CkyJjJcZ","1c5CllrZr45UBhWpIqM332","0LtOwyZoSNZKJWHqjzADpW","1XrSjpNe49IiygZfzb74pk",
"3HlK8txWAdtKMrbsqX40pl","4wajJ1o7jWIg62YqpkHC7S","1gSDTZHemEViEBiXysrlo0","05qEqp4nB0pq0J5wHxH8hp","5QLHGv0DfpeXLNFo7SFEy1",
"4dyx5SzxPPaD8xQIid5Wjj","3vQ4T78TTMOjQXGfXVKQJo","5e9TFTbltYBg2xThimr0rU","4tReFKumS5bcFahdXDiM1b","5jPYTT7rhC2IzRopDMtwyj",
"65krtHkaYLPr0mEbjL61UP","66tkDkPsznE5zIHNt4QkXB","66e1XUTzz2SwVxjxUj0hCq","3VObTAziCKm64udBqry9Ax","0t2QiRkpag0fAgs9zuCPlH",
"2lTm559tuIvatlT1u0JYG2","79xkyiTBHqdGg3SirACPwy","4NDIKHzqSGlIzyE6odth8e","1kwnxJNVl7cwcU98RvMBaR","709ZIqPHyFOpx2QdjmeWAM",
"7j3zZ2jAjzFD60UjhldhHo","1H4idkmruFoJBg1DvUv2tY","3dmqIB2Qxe2XZobw9gXxJ6","0Q7nA9OYsg4wac5FZYbI8J","0nMqu5vN44GNv8UOQxmBJK",
"1XBYiRV30ykHw5f4wm6qEn","0HOrDVS349XFcpCYsO2hAP","40KArIY2ZEFJjRzqcgpevL","306xT15GTuDs3NyopIANrh","5hmv0zcBcIX8OIVG98imHa",
"2pX4FpOgwItRVPPUFdRcxA","6Jk15hKKyysyF2iCNPTZBY","1k28sDTLOz942qa3wEtMQE","1yo16b3u0lptm6Cs7lx4AD","2ZWlPOoWh0626oTaHrnl2a",
"4qYHnP5AmKzXbJhciPV8si","5fewYZz1bCsj72vjSwSxzq","3vpLBt35y9gLu2Xv59PXLg","01z2fBGB8Hl3Jd3zXe4IXR","44CZRkOxv7UItaAUmh8PgN",
"6bUNEbXT7HovLW6BgPCBsb","4JfuiOWlWCkjP6OKurHjSn","6bkFgURDHKgWVHsekb18QU","3fgch6faHYPKqE6C3hIYfo","1Ub4tmxbYhdj3vX9IrXCAP",
"63xdwScd1Ai1GigAwQxE8y","5QTxFnGygVM4jFQiBovmRo","2BY7ALEWdloFHgQZG6VMLA","4gRA0i5sxx3jAhHaVjPnUN","6SMHgPgNkhe9lneNTbgtel",
"3jDdpx9PMlfMBS5tOBHFm9","16GUMo6u3D2qo9a19AkYct","6AIKEQvWItx9NcjtoNDOjh","0hCB0YR03f6AmQaHbwWDe8","5MXXbGYNmRHR7ULMvZYo5R",
"0pUh9vL0brGUJcVwEQnz1V","6GiHHXd9I4ja31vsMaZumx","6lFZbCc7pn6Lme1NP7qQqQ","3QKJELWORZZ7rUZDWeMWSA","0lgScP4Sc9teQbV8TBJac6",
"4AewKenHXKBt643p473xCk","6Hio4nlyWL2WBL8nYlbuGt","5TORlzrrvDGBMAM10QsiSy","57iDDD9N9tTWe75x6qhStw","6zfczP87XO2SxWlQtnjFNa",
"2JKlf0IYz5oWsT3OCLyjpO","2PdIo7ewQPuAsP99LVg9uy","1Rl9GHgsflyIVqBRyO45Zo","3IvTwPCCjfZczCN2k4qPiH","3mwFncaI2HBczQ92GP9MQF",
"2VuzBUB5V9AlpniCUhaszP","6xp1u6ZEHXX8DxJIFFrVoP","3fqwjXwUGN6vbzIwvyFMhx","1UMm1Qs3u59Wvk53zBUE8r","4O9t8Qq941SAzdGlex4noA",
"6KzkqZqhUBEsWYJJa2aBOd","1NoIZ1658UHpicKQ9rcWYh","4hXFaRVHANKX0kuieBB3qq","0o3r27hQXI3cqZbvfpljRh","6JRLFiX9NJSoRRKxowlBYr",
"3GIChxHmuLmBm5PTNZGDtj","51c94ac31swyDQj9B3Lzs3","1QEEqeFIZktqIpPI4jSVSF","1UGD3lW3tDmgZfAVDh6w7r","0myRViRgmQ3J8izICXEAVO",
"1WIZiOuNO3woKfdlSK2gNn","17wn00VCpnwY2GVIiLyXdD"
];
const TRACK_URLS = IDS.map(id => BASE + id);

const TARGETS = [
  { key: "slow", label: "First 4 clips", cut: 1.26, bpm: 95, lo: 88, hi: 102 },
  { key: "fast", label: "Next 4 clips",  cut: 0.94, bpm: 128, lo: 121, hi: 135 },
];

async function oEmbedFetch(url) {
  const r = await fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent(url)}&format=json`);
  if (!r.ok) throw new Error("no oembed");
  const d = await r.json();
  return { url, title: d.title || null, artist: d.author_name || null, thumb: d.thumbnail_url || null };
}

async function lookupBPMs(batch) {
  const lines = batch.map((t, i) => `${i + 1}. "${t.title}"${t.artist ? ` by ${t.artist}` : ""}`).join("\n");
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: "Music expert. Given numbered songs return JSON array of {i,bpm} where i is 1-based index and bpm is integer or null. ONLY the JSON array, no markdown.",
      messages: [{ role: "user", content: `BPMs for:\n${lines}` }]
    })
  });
  const d = await res.json();
  const txt = (d.content?.find(b => b.type === "text")?.text || "[]").replace(/```[^\n]*\n?/g,"").trim();
  return JSON.parse(txt);
}

export default function BPMFinder() {
  const [phase, setPhase] = useState("idle");
  const [msg, setMsg] = useState("");
  const [pct, setPct] = useState(0);
  const [tracks, setTracks] = useState([]);
  const [filter, setFilter] = useState("all");

  const run = useCallback(async () => {
    setPhase("running"); setTracks([]); setPct(0);

    // Phase 1 — oEmbed (batches of 15 concurrent)
    const infos = new Array(TRACK_URLS.length).fill(null);
    const CONC = 15;
    for (let i = 0; i < TRACK_URLS.length; i += CONC) {
      const slice = TRACK_URLS.slice(i, i + CONC);
      const settled = await Promise.allSettled(slice.map(oEmbedFetch));
      settled.forEach((s, j) => {
        infos[i + j] = s.status === "fulfilled" ? s.value : { url: TRACK_URLS[i + j], title: null, artist: null, thumb: null };
      });
      const done = Math.min(i + CONC, TRACK_URLS.length);
      setMsg(`Fetching track names… ${done}/${TRACK_URLS.length}`);
      setPct(Math.round(done / TRACK_URLS.length * 45));
    }

    // Phase 2 — BPM lookup (batches of 25)
    const BATCH = 25;
    const known = infos.filter(t => t.title);
    const bpmMap = {};
    for (let i = 0; i < known.length; i += BATCH) {
      const batch = known.slice(i, i + BATCH);
      const done = Math.min(i + BATCH, known.length);
      setMsg(`Looking up BPMs… ${done}/${known.length}`);
      setPct(45 + Math.round(done / known.length * 55));
      try {
        const results = await lookupBPMs(batch);
        results.forEach(({ i: idx, bpm }) => {
          const t = batch[idx - 1];
          if (t) bpmMap[t.url] = bpm ?? null;
        });
      } catch(e) { console.error(e); }
    }

    const final = infos.map(t => ({ ...t, bpm: bpmMap[t.url] ?? null }));
    setTracks(final);
    setPhase("done");
    setMsg("");
    setPct(100);
  }, []);

  const slowHits  = tracks.filter(t => t.bpm && t.bpm >= TARGETS[0].lo && t.bpm <= TARGETS[0].hi);
  const fastHits  = tracks.filter(t => t.bpm && t.bpm >= TARGETS[1].lo && t.bpm <= TARGETS[1].hi);
  const noTitle   = tracks.filter(t => !t.title);
  const noBPM     = tracks.filter(t => t.title && !t.bpm);

  const shown = filter === "slow" ? slowHits : filter === "fast" ? fastHits : [...slowHits, ...fastHits];

  const Card = ({ t, tag }) => (
    <div style={{
      display:"flex", alignItems:"center", gap:12, padding:"9px 12px",
      background:"var(--color-background-primary)",
      border:"0.5px solid var(--color-border-tertiary)",
      borderRadius:"var(--border-radius-md)"
    }}>
      {t.thumb
        ? <img src={t.thumb} alt="" style={{width:34,height:34,borderRadius:4,objectFit:"cover",flexShrink:0}}/>
        : <div style={{width:34,height:34,borderRadius:4,background:"var(--color-background-secondary)",flexShrink:0}}/>
      }
      <div style={{flex:1,minWidth:0}}>
        <div style={{fontWeight:500,fontSize:13,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{t.title}</div>
        {t.artist && <div style={{fontSize:12,color:"var(--color-text-secondary)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{t.artist}</div>}
      </div>
      {tag && (
        <span style={{
          fontSize:11,padding:"2px 8px",borderRadius:"var(--border-radius-md)",flexShrink:0,
          background: tag==="95"?"var(--color-background-info)":"var(--color-background-success)",
          color: tag==="95"?"var(--color-text-info)":"var(--color-text-success)"
        }}>{tag} BPM</span>
      )}
      <div style={{fontSize:13,fontWeight:500,color:"var(--color-text-secondary)",flexShrink:0,minWidth:32,textAlign:"right"}}>{t.bpm}</div>
      <a href={t.url} target="_blank" rel="noreferrer" style={{color:"var(--color-text-secondary)",flexShrink:0}} aria-label="Open in Spotify">
        <i className="ti ti-external-link" style={{fontSize:15}} aria-hidden="true"/>
      </a>
    </div>
  );

  return (
    <div style={{padding:"1.5rem 0",fontFamily:"var(--font-sans)"}}>
      <h2 className="sr-only">BPM finder for 252 Spotify tracks</h2>

      {/* Stat cards */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,marginBottom:"1.25rem"}}>
        {TARGETS.map(t => (
          <div key={t.key} style={{background:"var(--color-background-secondary)",borderRadius:"var(--border-radius-md)",padding:"12px 14px"}}>
            <div style={{fontSize:12,color:"var(--color-text-secondary)",marginBottom:3}}>{t.label}</div>
            <div style={{fontSize:20,fontWeight:500}}>{t.bpm} BPM</div>
            <div style={{fontSize:11,color:"var(--color-text-tertiary)"}}>cut every {t.cut}s · range {t.lo}–{t.hi}</div>
          </div>
        ))}
        <div style={{background:"var(--color-background-secondary)",borderRadius:"var(--border-radius-md)",padding:"12px 14px"}}>
          <div style={{fontSize:12,color:"var(--color-text-secondary)",marginBottom:3}}>Playlist</div>
          <div style={{fontSize:20,fontWeight:500}}>{TRACK_URLS.length}</div>
          <div style={{fontSize:11,color:"var(--color-text-tertiary)"}}>tracks</div>
        </div>
      </div>

      {/* Button */}
      {phase === "idle" && (
        <button onClick={run} style={{marginBottom:"1.25rem"}}>
          <i className="ti ti-wand" aria-hidden="true" style={{marginRight:6}}/>
          Scan all {TRACK_URLS.length} tracks ↗
        </button>
      )}

      {/* Progress */}
      {phase === "running" && (
        <div style={{marginBottom:"1.25rem"}}>
          <div style={{fontSize:13,color:"var(--color-text-secondary)",marginBottom:8}}>{msg}</div>
          <div style={{background:"var(--color-background-secondary)",borderRadius:100,height:5,overflow:"hidden"}}>
            <div style={{background:"var(--color-text-primary)",height:"100%",width:`${pct}%`,transition:"width 0.4s ease",borderRadius:100}}/>
          </div>
        </div>
      )}

      {/* Results */}
      {phase === "done" && (
        <>
          {/* Summary row */}
          <div style={{display:"flex",gap:8,marginBottom:"1.25rem",flexWrap:"wrap",alignItems:"center"}}>
            <span style={{fontSize:13,color:"var(--color-text-secondary)",marginRight:4}}>Show:</span>
            {["all","slow","fast"].map(f => (
              <button key={f} onClick={() => setFilter(f)} style={{
                fontSize:12, padding:"4px 12px",
                background: filter===f ? "var(--color-text-primary)" : "transparent",
                color: filter===f ? "var(--color-background-primary)" : "var(--color-text-secondary)",
                borderColor: filter===f ? "var(--color-text-primary)" : "var(--color-border-secondary)"
              }}>
                {f==="all" ? `All matches (${slowHits.length + fastHits.length})` : f==="slow" ? `~95 BPM (${slowHits.length})` : `~128 BPM (${fastHits.length})`}
              </button>
            ))}
            <span style={{marginLeft:"auto",fontSize:12,color:"var(--color-text-tertiary)"}}>
              {noTitle.length + noBPM.length > 0 && `${noTitle.length + noBPM.length} tracks skipped`}
            </span>
          </div>

          {shown.length === 0 ? (
            <p style={{color:"var(--color-text-secondary)",fontSize:14}}>No matches found in this range.</p>
          ) : (
            <div style={{display:"flex",flexDirection:"column",gap:6}}>
              {shown.map((t,i) => {
                const tag = slowHits.includes(t) ? "95" : "128";
                return <Card key={i} t={t} tag={filter==="all" ? tag : null}/>;
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}
