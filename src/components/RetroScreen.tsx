import type { CSSProperties, ReactNode } from "react";

const Flag = () => (
  <span className="flag"><i /><i /><i /><i /></span>
);

function WinButtons() {
  return <span className="btns"><i>_</i><i>□</i><i>×</i></span>;
}

function WinDesktop({ title, children, variant = "95" }: { title: string; children?: ReactNode; variant?: "95" | "98" }) {
  return (
    <div className={"rs win-desktop " + (variant === "98" ? "w98" : "")}>
      <div className="win-icons">
        <div className="win-icon"><div className="ic" style={{ background: "linear-gradient(#cfe3ff,#7aa0d0)", border: "0.3cqw solid #335" }} />My Computer</div>
        <div className="win-icon"><div className="ic" style={{ background: "linear-gradient(#fff,#bbb)", border: "0.3cqw solid #555" }} />Recycle Bin</div>
        <div className="win-icon"><div className="ic" style={{ background: "linear-gradient(#9cf,#48c)", border: "0.3cqw solid #246", borderRadius: "50%" }} />The Internet</div>
      </div>
      <div className="win-window bevel" style={{ left: "24cqw", top: "9cqw", width: "64cqw", height: "48cqw" }}>
        <div className="tb"><span>{title}</span><WinButtons /></div>
        <div style={{ padding: "1.4cqw", height: "calc(100% - 4cqw)" }}>{children}</div>
      </div>
      <div className="taskbar">
        <div className="startbtn"><Flag />Start</div>
        <div className="taskbtn">{title}</div>
        <div className="tray">3:42 PM</div>
      </div>
    </div>
  );
}

function MacClassic({ title, children, platinum, menu = ["File", "Edit", "View", "Special"] }: { title: string; children?: ReactNode; platinum?: boolean; menu?: string[] }) {
  return (
    <div className={"rs mac-screen " + (platinum ? "mac-platinum" : "")}>
      <div className="mac-menubar"><span></span><span>File</span>{menu.slice(1).map((m) => <span key={m}>{m}</span>)}</div>
      <div className="mac-window" style={{ left: "10cqw", top: "12cqw", width: "70cqw", height: "50cqw" }}>
        <div className="mac-title"><i /><span>{title}</span></div>
        <div style={{ padding: "2cqw", height: "calc(100% - 4cqw)", position: "relative" }}>{children}</div>
      </div>
      <div style={{ position: "absolute", right: "3cqw", top: "8cqw", textAlign: "center", fontSize: "1.8cqw" }}>
        <div style={{ width: "6cqw", height: "7cqw", border: "0.25cqw solid #000", margin: "0 auto 0.4cqw", background: "#fff", borderRadius: "0 0 0.6cqw 0.6cqw" }} />
        Trash
      </div>
    </div>
  );
}

function Browser({ url, children, title = "Netscape - [Welcome]" }: { url: string; children: ReactNode; title?: string }) {
  return (
    <div className="rs browser">
      <div className="tb"><span>{title}</span><WinButtons /></div>
      <div className="navbtns"><span>◀ Back</span><span>Forward ▶</span><span>Home</span><div className="loc">{url}</div><div className="nlogo">N</div></div>
      <div className="page white">{children}</div>
    </div>
  );
}

function Tetris() {
  const cells: Record<string, string> = {};
  const put = (x: number, y: number, c: string) => { cells[x + "," + y] = c; };
  ([[0,15,"#3cc"],[1,15,"#3cc"],[2,15,"#fc3"],[3,15,"#fc3"],[4,15,"#c5f"],[5,15,"#5d5"],[6,15,"#5d5"],[7,15,"#f55"],[8,15,"#f55"],[9,15,"#59f"],
   [1,14,"#3cc"],[2,14,"#3cc"],[3,14,"#fc3"],[5,14,"#c5f"],[6,14,"#c5f"],[7,14,"#c5f"],[8,14,"#59f"],[9,14,"#59f"],
   [2,13,"#f90"],[3,13,"#f90"],[4,13,"#f90"],[6,13,"#5d5"],[9,13,"#59f"],[3,12,"#f90"]] as [number, number, string][]).forEach(([x, y, c]) => put(x, y, c));
  [[4,3],[3,4],[4,4],[5,4]].forEach(([x, y]) => put(x, y, "#c5f"));
  return (
    <div className="rs tetris">
      <div style={{ display: "flex", gap: "4cqw", alignItems: "flex-start" }}>
        <div className="board">
          {Array.from({ length: 160 }).map((_, i) => {
            const c = cells[(i % 10) + "," + Math.floor(i / 10)];
            return <i key={i} style={c ? { background: c, boxShadow: "inset 0.5cqw 0.5cqw 0 rgba(255,255,255,.35), inset -0.5cqw -0.5cqw 0 rgba(0,0,0,.35)" } : undefined} />;
          })}
        </div>
        <div style={{ color: "#aab", fontFamily: "var(--mono)", fontSize: "2.4cqw", lineHeight: 2 }}>
          <div>SCORE</div><div style={{ color: "#fff" }}>012600</div><div>LINES</div><div style={{ color: "#fff" }}>014</div><div>LEVEL</div><div style={{ color: "#fff" }}>03</div>
        </div>
      </div>
    </div>
  );
}

const DOS_TEXT = "Starting MS-DOS...\n\nMicrosoft(R) MS-DOS(R) Version 5.00\n  (C)Copyright Microsoft Corp 1981-1991.\n\nC:\\>dir\n\n Volume in drive C has no label\n Directory of C:\\\n\nCOMMAND  COM     47845 04-09-91   5:00a\nAUTOEXEC BAT       312 10-12-93   8:14p\nCONFIG   SYS       228 10-12-93   8:14p\nGAMES        <DIR>     03-01-94   6:30p\n        4 file(s)      48385 bytes\n\nC:\\>";
const APPLE_TEXT = "APPLE ][\n\n]LOAD HELLO\n]RUN\nHELLO, AND WELCOME\nTO THE APPLE II.\n\n]";
const C64_TEXT = "    **** COMMODORE 64 BASIC V2 ****\n\n 64K RAM SYSTEM  38911 BASIC BYTES FREE\n\nREADY.\nLOAD\"*\",8,1\n\nSEARCHING FOR *\nLOADING\nREADY.\nRUN";
const LINUX_TEXT = "Linux version 0.01 (torvalds@?) ...\n386-20 details ok\n8 virtual consoles\nPartition table ok.\n";
const SHEET_TEXT = "        A          B          C          D\n 1   MONTH      SALES      COSTS      PROFIT\n 2   Jan         1200        800        400\n 3   Feb         1450        830        620\n 4   Mar         1600        910        690\n 5   Apr         1380        870        510\n 6   -----       -----      -----      -----\n 7   TOTAL       5630       3410       2220\n 8\n 9\n>A7:";

export default function RetroScreen({ visual, title, year }: { visual: string; title: string; year: number }) {
  switch (visual) {
    case "win95":
      return <WinDesktop title="Welcome"><div className="bevel-in" style={{ background: "#fff", height: "100%", padding: "2cqw", fontSize: "2.2cqw" }}><b style={{ fontSize: "3.4cqw" }}>Welcome to Windows 95</b><p style={{ margin: "1.5cqw 0" }}>Click the Start button to begin.</p><div style={{ textAlign: "right" }}><span className="bevel" style={{ padding: "0.5cqw 3cqw", display: "inline-block" }}>Close</span></div></div></WinDesktop>;
    case "win98":
      return <WinDesktop variant="98" title="My Computer"><div className="bevel-in" style={{ background: "#fff", height: "100%", padding: "2cqw", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "2cqw", fontSize: "1.9cqw", textAlign: "center" }}>{["3½ Floppy (A:)", "(C:)", "(D:)", "Printers", "Control Panel", "Dial-Up Networking"].map((n) => <div key={n}><div style={{ width: "6cqw", height: "5cqw", margin: "0 auto 0.6cqw", background: "linear-gradient(#dde,#99a)", border: "0.2cqw solid #557" }} />{n}</div>)}</div></WinDesktop>;
    case "winxp":
      return (
        <div className="rs xp-desktop">
          <div style={{ position: "absolute", right: "3cqw", top: "3cqw", color: "#fff", textAlign: "center", fontSize: "1.8cqw", textShadow: "1px 1px 1px #000" }}><div style={{ width: "5cqw", height: "6cqw", margin: "0 auto 0.4cqw", background: "linear-gradient(#ddd,#999)", borderRadius: "0.4cqw" }} />Recycle Bin</div>
          <div className="xp-window" style={{ left: "14cqw", top: "12cqw", width: "70cqw", height: "46cqw" }}>
            <div className="tb"><span>My Computer</span><span className="btns"><i>_</i><i>□</i><i className="x">×</i></span></div>
            <div style={{ display: "grid", gridTemplateColumns: "20cqw 1fr", height: "calc(100% - 4cqw)" }}>
              <div style={{ background: "linear-gradient(#7ba2e7,#6375d6)", padding: "1.4cqw", color: "#fff", fontSize: "1.8cqw" }}><div style={{ background: "#fff", color: "#215dc6", padding: "0.8cqw", borderRadius: "0.6cqw 0.6cqw 0 0", fontWeight: 700 }}>System Tasks</div><div style={{ background: "#d6dff7", color: "#000", padding: "0.8cqw", borderRadius: "0 0 0.6cqw 0.6cqw" }}>View system information<br /><br />Add or remove programs</div></div>
              <div style={{ padding: "2cqw", fontSize: "1.9cqw", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5cqw", alignContent: "start" }}>{["Local Disk (C:)", "CD Drive (D:)", "3½ Floppy (A:)", "Shared Documents"].map((n) => <div key={n} style={{ display: "flex", gap: "1cqw", alignItems: "center" }}><span style={{ width: "5cqw", height: "4cqw", background: "linear-gradient(#eef,#99b)", border: "0.2cqw solid #779", display: "inline-block" }} />{n}</div>)}</div>
            </div>
          </div>
          <div className="xp-task"><div className="xp-start"><Flag />start</div><div style={{ marginLeft: "auto", height: "100%", padding: "0 2cqw", background: "linear-gradient(180deg,#1aa0f0,#0c83dd)", color: "#fff", display: "flex", alignItems: "center", fontSize: "1.9cqw" }}>3:42 PM</div></div>
        </div>
      );
    case "win3":
      return (
        <div className="rs" style={{ background: "#7f7f7f", fontFamily: "Tahoma, Arial, sans-serif", color: "#000" }}>
          <div className="win-window bevel" style={{ left: "10cqw", top: "6cqw", width: "80cqw", height: "62cqw" }}>
            <div className="tb" style={{ background: "#000080", color: "#fff" }}><span>Program Manager</span><WinButtons /></div>
            <div style={{ padding: "0.6cqw 1.4cqw", fontSize: "2cqw", borderBottom: "0.2cqw solid #808080" }}>File&nbsp;&nbsp; Options&nbsp;&nbsp; Window&nbsp;&nbsp; Help</div>
            <div className="bevel-in" style={{ margin: "1.4cqw", background: "#fff", height: "46cqw", padding: "1.4cqw" }}>
              <div style={{ background: "#000080", color: "#fff", padding: "0.3cqw 1cqw", fontSize: "2cqw", display: "inline-block" }}>Main</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "2cqw", marginTop: "3cqw", textAlign: "center", fontSize: "1.8cqw" }}>
                {["File Manager", "Control Panel", "MS-DOS Prompt", "Windows Setup", "Solitaire", "Minesweeper", "Paintbrush", "Write"].map((n) => <div key={n}><div style={{ width: "5cqw", height: "5cqw", margin: "0 auto 0.5cqw", background: n === "Solitaire" ? "linear-gradient(#2a2,#181)" : "linear-gradient(#ddf,#99c)", border: "0.2cqw solid #446" }} />{n}</div>)}
              </div>
            </div>
          </div>
        </div>
      );
    case "win1":
      return (
        <div className="rs win1">
          <div className="menu"><span>File</span><span>Special</span></div>
          <div className="w" style={{ left: "3cqw", top: "6cqw", width: "45cqw", height: "40cqw" }}><div className="t">MS-DOS Executive</div><div style={{ padding: "1cqw", lineHeight: 1.6 }}>A:\&nbsp; C:\&nbsp;<br />AUTOEXEC.BAT<br />COMMAND.COM<br />PAINT.EXE<br />WRITE.EXE<br />CALC.EXE<br />CLOCK.EXE</div></div>
          <div className="w" style={{ left: "51cqw", top: "14cqw", width: "45cqw", height: "50cqw" }}><div className="t">Paint</div><div style={{ position: "relative", height: "100%" }}><div style={{ position: "absolute", left: "8cqw", top: "8cqw", width: "22cqw", height: "16cqw", border: "0.4cqw solid #000", borderRadius: "50%" }} /><div style={{ position: "absolute", left: "20cqw", top: "18cqw", width: "18cqw", height: "0.4cqw", background: "#000", transform: "rotate(-25deg)" }} /></div></div>
        </div>
      );
    case "mac1":
      return <MacClassic title="untitled folder">{([["System Folder", 4, 4], ["MacPaint", 26, 4], ["MacWrite", 48, 4], ["Empty Folder", 4, 26]] as [string, number, number][]).map(([n, x, y]) => <div key={n} style={{ position: "absolute", left: x + "cqw", top: y + "cqw", width: "18cqw", textAlign: "center", fontSize: "1.8cqw" }}><div style={{ width: "8cqw", height: "6cqw", margin: "0 auto 0.6cqw", border: "0.3cqw solid #000", background: "#fff", position: "relative" }}><div style={{ position: "absolute", top: "-1.4cqw", left: "-0.3cqw", width: "3.4cqw", height: "1.4cqw", border: "0.3cqw solid #000", borderBottom: 0, background: "#fff" }} /></div>{n}</div>)}</MacClassic>;
    case "macpaint":
      return <MacClassic title="untitled" menu={["File", "Edit", "Goodies", "Font", "FontSize", "Style"]}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "9cqw", borderRight: "0.25cqw solid #000", display: "grid", gridTemplateColumns: "1fr 1fr", alignContent: "start", background: "#fff" }}>{Array.from({ length: 14 }).map((_, i) => <div key={i} style={{ height: "4.4cqw", borderBottom: "0.15cqw solid #000", borderRight: "0.15cqw solid #000", background: i === 3 ? "#000" : "#fff" }} />)}</div>
        <svg viewBox="0 0 200 140" style={{ position: "absolute", left: "11cqw", top: "1cqw", width: "56cqw", height: "42cqw" }}><circle cx="70" cy="60" r="35" fill="none" stroke="#000" strokeWidth="2" /><circle cx="58" cy="52" r="3" /><circle cx="82" cy="52" r="3" /><path d="M52 72 Q70 88 88 72" fill="none" stroke="#000" strokeWidth="2" /><path d="M120 110 L150 40 L180 110 Z" fill="url(#dots)" stroke="#000" strokeWidth="2" /><defs><pattern id="dots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.2" /></pattern></defs></svg>
      </MacClassic>;
    case "macos9":
      return <MacClassic platinum title="Sherlock 2" menu={["File", "Edit", "View", "Label", "Special"]}>
        <div style={{ fontSize: "1.9cqw" }}><div style={{ display: "flex", gap: "1cqw", marginBottom: "2cqw" }}>{["Files", "Search Internet", "People", "Shop"].map((t, i) => <span key={t} style={{ padding: "0.4cqw 1.4cqw", borderRadius: "2cqw", background: i === 0 ? "linear-gradient(#cfe0ff,#7fa6e6)" : "linear-gradient(#fff,#d0d0d0)", border: "0.15cqw solid #777" }}>{t}</span>)}</div>
          <div style={{ border: "0.15cqw solid #888", background: "#fff", padding: "0.6cqw 1cqw", marginBottom: "2cqw" }}>holiday photos</div>
          {["Beach 1999.jpg", "Grandma's birthday.jpg", "Road trip.jpg"].map((f) => <div key={f} style={{ padding: "0.5cqw 0", borderBottom: "0.1cqw solid #ddd" }}>▣ {f}</div>)}
        </div>
      </MacClassic>;
    case "hypercard":
      return <div className="rs hypercard"><div className="card"><div style={{ fontSize: "3.4cqw", fontWeight: 700 }}>My Address Book</div><div style={{ marginTop: "2cqw", lineHeight: 1.8 }}>Name: _______________<br />Phone: ______________<br />Notes: a stack of cards, linked by buttons</div><div style={{ marginTop: "2cqw" }}><span className="btn2">◀ Prev</span><span className="btn2">Next ▶</span><span className="btn2">Home</span></div></div></div>;
    case "amiga":
      return <div className="rs amiga"><div className="am"><span>Workbench Screen</span><span>1,832,456 free memory</span></div><div className="aw"><div className="t"><span>Workbench</span><span>▣</span></div><div style={{ display: "flex", gap: "6cqw", padding: "5cqw", color: "#000" }}>{["RAM Disk", "Work", "Utilities"].map((n) => <div key={n} style={{ textAlign: "center" }}><div style={{ width: "9cqw", height: "6cqw", background: n === "RAM Disk" ? "#f90" : "#fff", border: "0.3cqw solid #000", margin: "0 auto 0.6cqw" }} />{n}</div>)}</div></div><div style={{ position: "absolute", right: "3cqw", top: "8cqw", textAlign: "center" }}><div style={{ width: "7cqw", height: "8cqw", background: "#fff", border: "0.3cqw solid #000", margin: "0 auto 0.4cqw" }} />Trashcan</div></div>;
    case "dos":
      return <div className="rs dos">{DOS_TEXT}<span className="cur" /></div>;
    case "apple2":
      return <div className="rs dos green">{APPLE_TEXT}<span className="cur" style={{ background: "#33ff66" }} /></div>;
    case "c64":
      return <div className="rs c64">{C64_TEXT}<span className="cur" style={{ background: "#8b7fd6" }} /></div>;
    case "linux":
      return <div className="rs linux">{LINUX_TEXT}<b>[torvalds@localhost]$ </b>{"uname -a\nLinux localhost 0.01 #1 i386\n"}<b>[torvalds@localhost]$ </b><span className="cur" style={{ background: "#d0d0d0" }} /></div>;
    case "wordstar":
      return <div className="rs wordstar"><span className="inv">{"  < <  OPENING MENU  > >                                "}</span>{"\n -Preliminary Commands-   -File Commands-  -System Commands-\n L Change logged drive    P PRINT a file   R Run a program\n F File directory off     E RENAME a file  X EXIT to system\n H Set help level         O COPY a file\n -Commands to open a file- Y DELETE a file\n D Open a document file\n N Open a non-document\n\n"}<span className="inv">{"L----!----!----!----!----!----!----!----!----!----!-----R"}</span>{"\nDear reader,\n\n  This letter was written with WordStar.\n  The cursor moves with Ctrl-E, S, D, X.\n"}</div>;
    case "sheet":
      return <div className="rs sheet">{SHEET_TEXT}</div>;
    case "tetris":
      return <Tetris />;
    case "oregon":
      return <div className="rs oregon"><div style={{ fontSize: "4cqw", letterSpacing: "0.3cqw" }}>THE OREGON TRAIL</div><div className="mt"><div className="sun" /></div><div>You may:<br />1. Travel the trail<br />2. Check supplies<br />3. Stop to rest<br /><br />What is your choice? <span className="cur" /></div></div>;
    case "prince":
      return <div className="rs prince"><div className="room" style={{ background: "repeating-linear-gradient(0deg, #5c4a3a 0 5cqw, #3a2e24 5cqw 5.4cqw)" }} /><div className="torch" style={{ left: "20cqw" }} /><div className="torch" style={{ right: "20cqw" }} />
        <div style={{ position: "absolute", left: "46cqw", bottom: "12cqw", width: "4cqw", height: "12cqw" }}><div style={{ width: "3cqw", height: "3cqw", borderRadius: "50%", background: "#e8c8a0", margin: "0 auto" }} /><div style={{ width: "4cqw", height: "5cqw", background: "#f2f2f2", marginTop: "0.3cqw" }} /><div style={{ width: "4cqw", height: "4cqw", background: "#e8e0d0" }} /></div>
        <div className="floor" /><div style={{ position: "absolute", bottom: "1.5cqw", left: "5cqw", right: "5cqw", display: "flex", justifyContent: "space-between", color: "#fff", fontFamily: "var(--mono)", fontSize: "2cqw" }}><span style={{ color: "#f55" }}>▲ ▲ ▲</span><span>Level 1</span><span>59 min</span></div></div>;
    case "simcity":
      return <div className="rs simcity"><div className="water" style={{ right: 0, top: 0, width: "22cqw", bottom: 0 }} /><div className="road" style={{ left: 0, right: "22cqw", top: "30cqw", height: "4cqw" }} /><div className="road" style={{ left: "36cqw", top: 0, bottom: 0, width: "4cqw" }} /><div className="road" style={{ left: 0, right: "22cqw", top: "60cqw", height: "4cqw" }} />
        {([[4, 4, 14, 18, "#9fbf7a"], [20, 6, 12, 16, "#7fa8d8"], [44, 4, 16, 18, "#d8c27a"], [6, 38, 24, 16, "#7fa8d8"], [44, 38, 14, 16, "#9fbf7a"], [62, 38, 12, 16, "#d8c27a"], [8, 67, 20, 6, "#c9d3e0"], [44, 67, 26, 6, "#c9d3e0"]] as [number, number, number, number, string][]).map(([x, y, w, h, c], i) => <div key={i} className="b" style={{ left: x + "cqw", top: y + "cqw", width: w + "cqw", height: h + "cqw", background: c }} />)}
        <div style={{ position: "absolute", left: "2cqw", bottom: "1cqw", background: "#c0c0c0", color: "#000", padding: "0.4cqw 1.4cqw", fontSize: "1.8cqw", fontFamily: "Geneva, sans-serif", border: "0.2cqw solid #000" }}>SimCity — May 1900 — $18,420 — R: 1,204</div></div>;
    case "doom":
      return <div className="rs doom"><div className="light" /><div className="wallL" /><div className="wallR" /><div className="end"><div style={{ position: "absolute", left: "40%", right: "40%", top: "25%", bottom: 0, background: "#5a4632", border: "0.4cqw solid #2a2018" }} /></div>
        <div style={{ position: "absolute", left: "47%", bottom: "14%", width: "6%", height: "22%", background: "linear-gradient(#666,#333)", clipPath: "polygon(30% 0, 70% 0, 100% 100%, 0 100%)" }} />
        <div className="hud"><span style={{ fontSize: "2cqw", color: "#bbb" }}>AMMO</span><span>50</span><span style={{ fontSize: "2cqw", color: "#bbb" }}>HEALTH</span><span>100%</span><span style={{ fontSize: "2cqw", color: "#bbb" }}>ARMOR</span><span>0%</span></div></div>;
    case "netscape":
      return <Browser url="http://home.netscape.com/"><div style={{ padding: "3cqw", textAlign: "center" }}><div style={{ font: "700 5cqw Arial", color: "#006" }}>Welcome to Netscape</div><div style={{ height: "0.3cqw", background: "#999", margin: "2cqw 0" }} /><div style={{ textAlign: "left", fontSize: "2.3cqw", lineHeight: 1.8 }}><span className="lnk">Netscape Destinations</span> · <span className="lnk">Download Netscape Navigator</span><br /><span className="lnk">Net Search</span> · <span className="vlnk">Newsgroups</span> · <span className="lnk">Handbook</span><br /><br />Thank you for using Netscape Navigator, the world&apos;s most popular browser.</div></div></Browser>;
    case "mosaic":
      return <Browser title="Mosaic: Document View" url="http://www.ncsa.uiuc.edu/SDG/Software/Mosaic/"><div style={{ padding: "3cqw", fontSize: "2.3cqw", lineHeight: 1.6 }}><div style={{ fontSize: "4cqw", fontWeight: 700 }}>NCSA Mosaic</div><p>Mosaic is an Internet information browser and World Wide Web client. Pictures now appear <i>inside</i> the page:</p><div style={{ display: "flex", gap: "2cqw", alignItems: "center" }}><div style={{ width: "16cqw", height: "12cqw", background: "linear-gradient(160deg,#69c,#248)", border: "0.3cqw solid #0000ee" }} /><span className="lnk">NCSA Home Page</span></div></div></Browser>;
    case "ie":
      return <Browser title="Microsoft Internet Explorer" url="http://www.msn.com/"><div style={{ padding: "3cqw" }}><div style={{ display: "flex", alignItems: "center", gap: "1.4cqw" }}><span style={{ font: "italic 700 7cqw 'Times New Roman'", color: "#2a7de1", textShadow: "0.3cqw 0.3cqw 0 #fc3" }}>e</span><span style={{ font: "700 4cqw Arial", color: "#333" }}>Internet Explorer</span></div><div style={{ marginTop: "3cqw", fontSize: "2.3cqw", lineHeight: 1.8 }}><span className="lnk">Best of the Web</span><br /><span className="lnk">Search the Internet</span><br /><span className="lnk">Microsoft Network</span></div></div></Browser>;
    case "firefox":
      return <Browser title="Mozilla Firefox" url="http://www.mozilla.org/products/firefox/"><div style={{ padding: "3cqw", display: "flex", gap: "3cqw", alignItems: "center" }}><div style={{ width: "24cqw", height: "24cqw", borderRadius: "50%", background: "radial-gradient(circle at 40% 40%, #ffb347, #f26b1d 50%, #2a5db0 75%)" }} /><div><div style={{ font: "700 5cqw Arial" }}>Firefox 1.0</div><div style={{ fontSize: "2.3cqw", marginTop: "1cqw", lineHeight: 1.7 }}>Tabbed browsing · Pop-up blocking<br /><span className="lnk">Download</span> · <span className="lnk">Extensions</span></div></div></div></Browser>;
    case "google":
      return <div className="rs google"><div className="logo"><span>G</span><span>o</span><span>o</span><span>g</span><span>l</span><span>e</span><span className="beta">beta</span></div><div style={{ fontSize: "2cqw", marginTop: "2cqw" }}>Search the web using Google</div><div className="webinput" /><div className="gbtn"><span>Google Search</span><span>I&apos;m feeling lucky</span></div><div style={{ fontSize: "1.7cqw", marginTop: "5cqw" }}><span className="lnk">Copyright ©1998 Google Inc.</span></div></div>;
    case "yahoo":
      return <div className="rs yahoo"><div className="ylogo">Yahoo<small>!</small></div><div style={{ display: "flex", justifyContent: "center", gap: "1cqw" }}><div className="webinput" style={{ margin: 0, width: "44cqw" }} /><span className="webbtn">Search</span></div><div className="cols"><div><b className="lnk">Arts</b><br />Humanities, Photography…<br /><br /><b className="lnk">Business</b><br />Companies, Jobs…</div><div><b className="lnk">Computers</b><br />Internet, Software…<br /><br /><b className="lnk">Education</b><br />College, K-12…</div><div><b className="lnk">Recreation</b><br />Sports, Travel…<br /><br /><b className="lnk">Science</b><br />Astronomy, Biology…</div></div></div>;
    case "yandex":
      return <div className="rs yandex"><div className="yl"><b>Я</b>ndex</div><div className="row"><div /><span>Найти</span></div><div style={{ marginTop: "3cqw", fontSize: "2.1cqw", lineHeight: 1.9 }}><span className="lnk">Новости</span> · <span className="lnk">Закладки</span> · <span className="lnk">Почта</span><br /><span style={{ color: "#555" }}>Найдётся всё</span></div></div>;
    case "altavista":
      return <div className="rs altavista"><div className="al">Alta<i>V</i>ista</div><div style={{ fontSize: "2cqw", margin: "2cqw 0" }}>Search the Web</div><div style={{ display: "flex", justifyContent: "center", gap: "1cqw" }}><div className="webinput" style={{ margin: 0 }} /><span className="webbtn">Submit</span></div><div style={{ marginTop: "4cqw", fontSize: "1.8cqw" }}>Tens of millions of pages indexed</div></div>;
    case "cern":
      return <div className="rs cern"><h4>World Wide Web</h4><div>The WorldWideWeb (W3) is a wide-area <span className="lnk">hypermedia</span> information retrieval initiative aiming to give universal access to a large universe of documents.<br /><br />Everything there is online about W3 is linked directly or indirectly to this document.<br /><br /><span className="lnk">What&apos;s out there?</span><br /><span className="lnk">Help</span> on the browser you are using<br /><span className="lnk">Software Products</span></div></div>;
    case "amazon":
      return <div className="rs amazon"><div className="top">amazon<b>.com</b> <small>Earth&apos;s Biggest Bookstore</small></div><div className="tabs"><span>Welcome</span><span>Books</span><span>Music</span><span>Video</span><span>Your Account</span></div><div className="body"><div className="side"><b>Search</b><div style={{ height: "3cqw", background: "#fff", border: "0.2cqw inset #999", margin: "0.6cqw 0" }} /><span className="lnk">Browse subjects</span><br /><br /><b>Bestsellers</b><br /><span className="lnk">Top 100 books</span></div><div><b style={{ fontSize: "2.6cqw" }}>Welcome to Amazon.com</b><p style={{ margin: "1cqw 0" }}>We have <span className="lnk">earth&apos;s biggest selection</span> of books, at up to 40% off.</p><b>Spotlight</b><br /><span className="lnk">New &amp; future releases</span><br /><span className="lnk">Award winners</span></div></div></div>;
    case "geocities":
      return <div className="rs geocities"><div style={{ fontSize: "2cqw" }}>★彡 Welcome to my homepage 彡★</div><h4>~*~ My Cool Page ~*~</h4><div className="rainbow">Thanks for visiting!!! Sign my guestbook!</div><div className="construction"><span>UNDER CONSTRUCTION</span></div><div><div className="counter">{["0", "0", "4", "2", "7", "1"].map((d, i) => <i key={i}>{d}</i>)}</div></div><div style={{ marginTop: "1.5cqw", fontSize: "1.9cqw" }}>Best viewed with Netscape Navigator 4.0 · 800×600</div></div>;
    case "spacejam":
      return <div className="rs spacejam"><div className="sj">SPACE JAM</div><div style={{ fontSize: "2cqw", color: "#9cf" }}>Jam Central</div><div className="grid">{["Planet B-Ball", "Lunataculia", "Jam Central", "The Lineup", "Press Box", "Souvenirs"].map((n) => <span key={n}>{n}</span>)}</div></div>;
    case "hotmail":
      return <div className="rs hotmail"><div className="hh">HOT<b>MAIL</b></div><div className="hb"><b style={{ fontSize: "3cqw" }}>Get your free, lifetime email address!</b><p>Access your email from any web browser, anywhere in the world.</p><span className="webbtn">Sign Up Here!</span>&nbsp;&nbsp;<span className="lnk">Login</span></div></div>;
    case "wikipedia":
      return <div className="rs wikipedia"><div className="wh"><div className="globe">W</div><div><h4>Wikipedia</h4><div style={{ fontSize: "1.8cqw" }}>The Free Encyclopedia</div></div></div><div style={{ display: "grid", gridTemplateColumns: "20cqw 1fr", gap: "2cqw", marginTop: "2cqw" }}><div style={{ fontSize: "1.8cqw" }}><span className="lnk">Home</span><br /><span className="lnk">Recent changes</span><br /><span className="lnk">Help</span></div><div>Welcome to <b>Wikipedia</b>, the free encyclopedia that anyone can edit.<br /><br /><span className="lnk">Arts</span> · <span className="lnk">Science</span> · <span className="lnk">History</span> · <span className="lnk">Geography</span></div></div></div>;
    case "myspace":
      return <div className="rs myspace"><div className="mh">myspace<span>.com</span></div><div className="mb"><div><div className="box"><h5>Tom</h5><div><div className="ph" /><br />Male<br />Santa Monica, CA</div></div></div><div><div className="box"><h5>Tom&apos;s Friend Space</h5><div>&quot;Thanks for adding me!&quot;</div></div><div className="box"><h5>Tom&apos;s Friends</h5><div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "1cqw" }}>{Array.from({ length: 8 }).map((_, i) => <div key={i} style={{ textAlign: "center", padding: 0 }}><div style={{ height: "6cqw", background: ["#c99", "#9c9", "#99c", "#cc9"][i % 4] }} />friend{i + 1}</div>)}</div></div></div></div></div>;
    case "facebook":
      return <div className="rs facebook"><div className="fh">[ thefacebook ]<span>about | contact | faq</span></div><div className="fb"><div className="login"><b>Login</b><div /><div /><span className="webbtn" style={{ fontSize: "1.7cqw" }}>login</span></div><div><b style={{ fontSize: "3cqw" }}>Welcome to Thefacebook</b><p>Thefacebook is an online directory that connects people through social networks at colleges.</p><span className="lnk">register</span></div></div></div>;
    case "youtube":
      return <div className="rs youtube"><div className="yh"><div className="yl">You<span>Tube</span></div><div className="webinput" style={{ margin: 0, width: "34cqw", height: "3.4cqw" }} /></div><div style={{ padding: "1cqw 2cqw", background: "#eee" }}>Your Digital Video Repository</div><div className="vids">{["Me at the zoo", "Skate video", "My cat", "Guitar solo", "Beach trip", "Funny dog", "Concert", "Road trip"].map((n) => <div key={n} style={{ background: "none", border: 0 }}><div style={{ aspectRatio: "4/3", background: "linear-gradient(135deg,#666,#222)", border: "0.2cqw solid #999" }} /><p>{n}</p></div>)}</div></div>;
    case "neopets":
      return <div className="rs neopets"><div className="nh">Neopets</div><div className="pets"><div className="pet" style={{ background: "#f77" }} /><div className="pet" style={{ background: "#7c7" }} /><div className="pet" style={{ background: "#79d" }} /></div><div style={{ marginTop: "3cqw" }}>Create a pet · Explore Neopia · Play games</div></div>;
    case "winamp":
      return <div className="rs winamp"><div className="player"><div className="pt"><span>WINAMP</span><span>_ □ ×</span></div><div className="lcd"><div className="time">02:47</div><div className="bars">{[0, .2, .5, .1, .7, .3, .6, .15, .4, .8, .25, .55].map((d, i) => <i key={i} style={{ animationDelay: d + "s", height: "40%" }} />)}</div></div><div className="marq">1. Artist - Midnight Drive (03:48) *** 128 kbps stereo</div><div className="ctl"><span>◀◀</span><span>▶</span><span>❚❚</span><span>■</span><span>▶▶</span><span>▲</span></div></div><div className="eq">{[60, 70, 55, 45, 50, 65, 75, 80, 70, 60].map((h, i) => <i key={i} style={{ height: h + "%" }} />)}</div></div>;
    case "icq":
      return <div className="rs icq"><div className="fl">{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <div key={a} className="petal" style={{ transform: "rotate(" + a + "deg)" }} />)}<div style={{ position: "absolute", left: "50%", top: "50%", width: "8cqw", height: "8cqw", margin: "-4cqw", borderRadius: "50%", background: "#ffe14d", border: "0.3cqw solid #c9a000" }} /></div><div className="label">ICQ</div><div className="num">UIN 12345678 · Online</div></div>;
    case "aim":
      return <div className="rs aim"><div className="aw"><div className="tb"><span>Buddy List</span><WinButtons /></div><div style={{ background: "#fc3", height: "8cqw", display: "flex", alignItems: "center", padding: "0 2cqw", fontWeight: 700 }}>☺ screenname99</div>{[["Buddies (4/6)", ""], ["sk8ter_girl", ""], ["cool_dude98 ✈", ""], ["xXmusicloverXx", "away"], ["mom", ""]].map(([n, s], i) => i === 0 ? <div key={n} style={{ padding: "0.8cqw 1.6cqw", fontWeight: 700 }}>▾ {n}</div> : <div key={n} className="buddy"><span className="dot" style={s ? { background: "#ccc", borderColor: "#888" } : undefined} />{n}{s && <i style={{ color: "#777" }}> (away)</i>}</div>)}</div></div>;
    case "msn":
      return <div className="rs messenger"><div className="mw"><div className="tb"><span>kate - Conversation</span><WinButtons /></div><div className="chat"><b>kate says:</b><br />hey!! are you coming online tonight?<br /><i>mike says:</i><br />yes! downloading a song, 40 min left :)<br /><b>kate says:</b><br />lol ok *nudge*<br /><i>mike says:</i><br />(handshake)</div><div style={{ height: "8cqw", borderTop: "0.2cqw solid #bcd", margin: "0 1cqw 1cqw" }} /></div></div>;
    case "napster":
      return <div className="rs napster"><div className="nw bevel"><div className="tb"><span>napster</span><WinButtons /></div><div style={{ padding: "1cqw", display: "flex", gap: "1cqw" }}><div className="bevel-in" style={{ flex: 1, background: "#fff", padding: "0.4cqw" }}>summer hit</div><span className="bevel" style={{ padding: "0.3cqw 2cqw" }}>Find</span></div><table><thead><tr><th>Filename</th><th>Bitrate</th><th>Ping</th></tr></thead><tbody>{[["summer_hit_remix.mp3", "128", "320"], ["summer_hit_(live).mp3", "160", "810"], ["Summer Hit.mp3", "128", "450"], ["summer-hit-radio-edit.mp3", "192", "1200"]].map((r) => <tr key={r[0]}>{r.map((c) => <td key={c}>{c}</td>)}</tr>)}</tbody></table></div></div>;
    case "limewire":
      return <div className="rs limewire"><div className="lw"><div className="ll">LimeWire</div><div className="search"><div>favorite song</div><span>Search</span></div><div className="res">● favorite_song.mp3 — 4.2 MB — 192 kbps<br />● favorite song (album version).mp3 — 5.1 MB<br />● favorite_song_live.mp3 — 6.8 MB<br /><span style={{ color: "#e88" }}>● favorite_song.exe — 1.1 MB</span></div></div></div>;
    case "realplayer":
      return <div className="rs realplayer"><div className="rp"><div className="scr">Buffering... 47%</div><div className="rbar"><i /></div><div style={{ marginTop: "1.4cqw", fontSize: "1.9cqw", display: "flex", justifyContent: "space-between" }}><span>▶ ❚❚ ■</span><span>Live Radio</span></div></div></div>;
    case "mirc":
      return <div className="rs mirc"><div className="tb"><span>mIRC - #chat</span><WinButtons /></div><div className="ml"><span className="g">*** Now talking in #chat</span><br /><span className="b">&lt;luna&gt;</span> hi everyone!<br /><span className="b">&lt;pixel_kid&gt;</span> anyone here from Russia?<br /><span className="r">&lt;max2000&gt;</span> welcome :)<br /><span className="g">*** neo_99 has joined #chat</span><br /><span className="b">&lt;luna&gt;</span> brb, mom needs the phone line</div><div style={{ borderTop: "0.2cqw solid #888", padding: "0.6cqw 1.4cqw" }}>/join #</div></div>;
    case "flash":
      return <div className="rs flash"><div><div style={{ fontSize: "2.2cqw", color: "#aaa", letterSpacing: "0.5cqw" }}>A MACROMEDIA PRODUCTION</div><div className="fl">FLASH</div><div className="skip">SKIP INTRO »</div></div></div>;
    case "paint":
      return <div className="rs paint"><div className="tb"><span>untitled - Paint</span><WinButtons /></div><div style={{ padding: "0.4cqw 1.2cqw", fontSize: "1.9cqw" }}>File&nbsp; Edit&nbsp; View&nbsp; Image&nbsp; Colors&nbsp; Help</div><div className="canvas"><div className="tools">{Array.from({ length: 16 }).map((_, i) => <i key={i} />)}</div><div className="art"><svg viewBox="0 0 200 140" style={{ width: "100%", height: "100%" }}><rect x="0" y="100" width="200" height="40" fill="#3a3" /><circle cx="165" cy="28" r="14" fill="#fc3" /><polygon points="30,100 70,45 110,100" fill="#7a5a3a" /><rect x="120" y="75" width="30" height="25" fill="#c55" /><polygon points="116,75 135,58 154,75" fill="#833" /></svg></div></div><div style={{ height: "5cqw", display: "flex", alignItems: "center", gap: "0.6cqw", padding: "0.6cqw 1.2cqw" }}>{["#000", "#fff", "#808080", "#c0c0c0", "#800000", "#f00", "#808000", "#ff0", "#008000", "#0f0", "#008080", "#0ff", "#000080", "#00f", "#800080", "#f0f"].map((c) => <i key={c} style={{ width: "3.4cqw", height: "3.4cqw", background: c, border: "0.2cqw solid", borderColor: "#808080 #fff #fff #808080" }} />)}</div></div>;
    case "photoshop":
      return <div className="rs photoshop"><div className="pm"><span></span><span>File</span><span>Edit</span><span>Mode</span><span>Image</span><span>Filter</span><span>Select</span><span>Window</span></div><div style={{ position: "absolute", left: "1cqw", top: "6cqw", width: "7cqw", background: "#ddd", border: "0.2cqw solid #000", display: "grid", gridTemplateColumns: "1fr 1fr" }}>{Array.from({ length: 12 }).map((_, i) => <i key={i} style={{ height: "3.4cqw", border: "0.1cqw solid #999" }} />)}</div><div className="pw"><svg viewBox="0 0 200 160" style={{ width: "100%", height: "100%" }}><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f9a" /><stop offset="1" stopColor="#fc9" /></linearGradient></defs><rect width="200" height="160" fill="url(#sky)" /><circle cx="100" cy="90" r="30" fill="#f63" /><rect y="110" width="200" height="50" fill="#315" /></svg></div><div className="layers"><div style={{ background: "#ccc" }}>Layers</div><div>◉ Layer 2</div><div style={{ background: "#cde" }}>◉ Background</div></div></div>;
    case "itunes":
      return <div className="rs itunes"><div className="it"><div className="tl"><i /><i /><i /></div><div className="lcd2">Midnight Drive<br /><span style={{ fontSize: "1.6cqw" }}>The Cassettes — Night Roads</span></div></div><div className="list" style={{ marginTop: "1cqw" }}>{[["Midnight Drive", "3:48"], ["Cassette Dreams", "4:12"], ["Dial-Up Love", "2:57"], ["Pixel Sunset", "3:30"], ["Last Train Home", "5:01"]].map(([a, b], i) => <div key={a} style={i === 0 ? { background: "#3d6dcc", color: "#fff" } : undefined}><span>♪ {a}</span><span>{b}</span></div>)}</div></div>;
    default:
      return <div className="rs generic"><div><div className="gy">{year}</div><div className="gt">{title}</div></div></div>;
  }
}

