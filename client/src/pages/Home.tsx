import { useState, useRef, useEffect } from "react";
import {
  Users, TrendingUp, DollarSign, Calendar, Megaphone,
  FileText, Briefcase, MessageSquare, Bell, Plus,
  Phone, Mail, BookOpen, StickyNote, Settings, Filter,
  Download, ChevronRight, Zap, Bot, Send, X, Search,
  BarChart2, Target, ArrowUpRight, Activity
} from "lucide-react";
import { AreaChart, Area, ResponsiveContainer, Tooltip } from "recharts";

const sparkData = {
  contacts: [
    { v: 2100 }, { v: 2200 }, { v: 2350 }, { v: 2280 }, { v: 2500 }, { v: 2650 }, { v: 2847 }
  ],
  deals: [
    { v: 120 }, { v: 130 }, { v: 125 }, { v: 140 }, { v: 148 }, { v: 152 }, { v: 156 }
  ],
  revenue: [
    { v: 60 }, { v: 65 }, { v: 70 }, { v: 72 }, { v: 78 }, { v: 84 }, { v: 89.2 }
  ],
  meetings: [
    { v: 18 }, { v: 20 }, { v: 17 }, { v: 22 }, { v: 21 }, { v: 23 }, { v: 24 }
  ]
};

const contacts = [
  { initials: "SJ", name: "Sarah Johnson", company: "TechCorp Inc.", phone: "+1 (555) 123-4567", value: "$12.5K", status: "Active", color: "#4ade80" },
  { initials: "MC", name: "Michael Chen", company: "StartupHub", phone: "+1 (555) 987-6543", value: "$8.2K", status: "Inactive", color: "#f59e0b" },
  { initials: "AP", name: "Anna Petrova", company: "Nexus Ltd.", phone: "+1 (555) 246-8101", value: "$21.0K", status: "Active", color: "#4ade80" },
  { initials: "JR", name: "James Rivera", company: "BlueSky Co.", phone: "+1 (555) 321-7654", value: "$5.4K", status: "Active", color: "#4ade80" },
];

const navItems = [
  { icon: Users, label: "Contacts", id: "contacts" },
  { icon: BarChart2, label: "Analytics", id: "analytics" },
  { icon: DollarSign, label: "Sales Pipeline", id: "pipeline" },
  { icon: Calendar, label: "Calendar", id: "calendar" },
  { icon: Megaphone, label: "Campaigns", id: "campaigns" },
];

const toolItems = [
  { icon: FileText, label: "Reports", id: "reports" },
  { icon: Briefcase, label: "Deals", id: "deals" },
  { icon: MessageSquare, label: "Messages", id: "messages" },
];

function StatCard({ icon: Icon, label, value, change, data, color, accentColor }: any) {
  return (
    <div style={{
      background: "rgba(255,255,255,0.04)",
      border: "1px solid rgba(255,255,255,0.09)",
      borderRadius: 16,
      padding: "20px 20px 0 20px",
      display: "flex",
      flexDirection: "column",
      gap: 4,
      overflow: "hidden",
      position: "relative",
      flex: 1,
      minWidth: 0
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <span style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", fontFamily: "monospace", letterSpacing: 1, textTransform: "uppercase" }}>{label}</span>
        <div style={{ background: `${accentColor}22`, borderRadius: 8, padding: "6px", display: "flex" }}>
          <Icon size={16} color={accentColor} />
        </div>
      </div>
      <div style={{ fontSize: 28, fontWeight: 700, color: "#fff", letterSpacing: -1 }}>{value}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        <ArrowUpRight size={13} color="#4ade80" />
        <span style={{ fontSize: 12, color: "#4ade80", fontWeight: 600 }}>{change}</span>
        <span style={{ fontSize: 11, color: "rgba(255,255,255,0.35)" }}>vs last month</span>
      </div>
      <div style={{ height: 56, marginLeft: -20, marginRight: -20 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id={`g-${label}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={accentColor} stopOpacity={0.3} />
                <stop offset="100%" stopColor={accentColor} stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area type="monotone" dataKey="v" stroke={accentColor} strokeWidth={2} fill={`url(#g-${label})`} dot={false} />
            <Tooltip
              contentStyle={{ background: "#1a1a2e", border: "none", borderRadius: 8, fontSize: 11, color: "#fff" }}
              itemStyle={{ color: accentColor }}
              formatter={(v: any) => [v, label]}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function AiChat({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<any[]>([
    { role: "assistant", content: "Hi! I'm Xperia, your CRM AI. Ask me about your contacts, deals, or sales targets!" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg = { role: "user", content: input };
    const newMsgs = [...messages, userMsg];
    setMessages(newMsgs);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: "You are Xperia, a friendly CRM AI assistant. The user's CRM has: 2,847 total contacts (+12%), 156 active deals (+8%), $89.2K revenue (+23%), 24 meetings (+5%). Monthly sales target: $125K (68% reached at $85K). Quarterly target: $375K (45% reached at $168K). Top contacts: Sarah Johnson (TechCorp, $12.5K, Active), Michael Chen (StartupHub, $8.2K, Inactive). Be concise and helpful.",
          messages: newMsgs.map(m => ({ role: m.role, content: m.content }))
        })
      });
      const data = await res.json();
      const reply = data.content?.[0]?.text || "Sorry, I couldn't process that.";
      setMessages(prev => [...prev, { role: "assistant", content: reply }]);
    } catch {
      setMessages(prev => [...prev, { role: "assistant", content: "Connection error. Please try again." }]);
    }
    setLoading(false);
  };

  return (
    <div style={{
      position: "absolute", bottom: 0, right: 0, width: 300,
      background: "#12121e", border: "1px solid rgba(255,255,255,0.12)",
      borderRadius: "16px 16px 0 0", display: "flex", flexDirection: "column",
      boxShadow: "0 -8px 32px rgba(0,0,0,0.5)", zIndex: 100, maxHeight: 420
    }}>
      <div style={{ padding: "12px 16px", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ background: "linear-gradient(135deg,#f59e0b,#ef4444)", borderRadius: 8, padding: 4, display: "flex" }}>
            <Bot size={14} color="#fff" />
          </div>
          <span style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>Xperia AI</span>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#4ade80", display: "inline-block" }} />
        </div>
        <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.5)", padding: 2 }}>
          <X size={14} />
        </button>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: 12, display: "flex", flexDirection: "column", gap: 8, minHeight: 0, maxHeight: 280 }}>
        {messages.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
            <div style={{
              maxWidth: "82%", padding: "8px 12px", borderRadius: m.role === "user" ? "12px 12px 2px 12px" : "12px 12px 12px 2px",
              background: m.role === "user" ? "linear-gradient(135deg,#f59e0b,#ef4444)" : "rgba(255,255,255,0.07)",
              fontSize: 12, lineHeight: 1.5, color: "#fff"
            }}>
              {m.content}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display: "flex" }}>
            <div style={{ background: "rgba(255,255,255,0.07)", borderRadius: "12px 12px 12px 2px", padding: "8px 12px", display: "flex", gap: 4 }}>
              {[0, 1, 2].map(i => (
                <div key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: "#f59e0b", animation: `bounce 1s ${i * 0.2}s infinite` }} />
              ))}
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>
      <div style={{ padding: "8px 12px", borderTop: "1px solid rgba(255,255,255,0.08)", display: "flex", gap: 8 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && send()}
          placeholder="Ask Xperia..."
          style={{
            flex: 1, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 8, padding: "7px 10px", fontSize: 12, color: "#fff", outline: "none"
          }}
        />
        <button onClick={send} disabled={loading} style={{
          background: "linear-gradient(135deg,#f59e0b,#ef4444)", border: "none",
          borderRadius: 8, padding: "7px 10px", cursor: "pointer", display: "flex", alignItems: "center"
        }}>
          <Send size={13} color="#fff" />
        </button>
      </div>
    </div>
  );
}

export default function CRMDashboard() {
  const [activeNav, setActiveNav] = useState("contacts");
  const [showChat, setShowChat] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = contacts.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.company.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{
      display: "flex", height: "100vh", background: "#0b0b14", color: "#fff",
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif", overflow: "hidden", position: "relative"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 4px; }
        @keyframes bounce { 0%,80%,100% { transform:scale(0.7); opacity:0.4; } 40% { transform:scale(1); opacity:1; } }
        .nav-btn { width:100%; display:flex; align-items:center; gap:10px; padding:9px 14px; border-radius:10px; border:none; background:transparent; color:rgba(255,255,255,0.55); cursor:pointer; font-size:13.5px; font-weight:500; transition:all 0.15s; }
        .nav-btn:hover { background:rgba(255,255,255,0.07); color:#fff; }
        .nav-btn.active { background:rgba(245,158,11,0.15); color:#f59e0b; }
        .action-btn { display:flex; align-items:center; gap:10px; padding:8px 12px; border-radius:10px; border:none; background:rgba(255,255,255,0.06); color:rgba(255,255,255,0.6); cursor:pointer; font-size:13px; font-weight:500; transition:all 0.15s; }
        .action-btn:hover { background:rgba(255,255,255,0.1); color:#fff; }
        .contact-row { display:flex; align-items:center; gap:12px; padding:12px 0; border-bottom:1px solid rgba(255,255,255,0.04); }
        .contact-row:last-child { border-bottom:none; }
      `}</style>

      {/* Sidebar */}
      <div style={{ width: 200, background: "rgba(255,255,255,0.025)", borderRight: "1px solid rgba(255,255,255,0.07)", display: "flex", flexDirection: "column", padding: "24px 12px", flexShrink: 0 }}>
        <div style={{ marginBottom: 28, paddingLeft: 4 }}>
          <div style={{ fontSize: 18, fontWeight: 700, color: "#fff", letterSpacing: -0.5 }}>CRM Pro</div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginTop: 2 }}>Customer Management</div>
        </div>

        <div style={{ fontSize: 10, letterSpacing: 1.5, color: "rgba(255,255,255,0.25)", fontWeight: 600, marginBottom: 8, paddingLeft: 4 }}>MAIN MENU</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {navItems.map(({ icon: Icon, label, id }) => (
            <button key={id} className={`nav-btn${activeNav === id ? " active" : ""}`} onClick={() => setActiveNav(id)}>
              <Icon size={16} />
              {label}
            </button>
          ))}
        </div>

        <div style={{ fontSize: 10, letterSpacing: 1.5, color: "rgba(255,255,255,0.25)", fontWeight: 600, margin: "20px 0 8px", paddingLeft: 4 }}>CRM TOOLS</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {toolItems.map(({ icon: Icon, label, id }) => (
            <button key={id} className={`nav-btn${activeNav === id ? " active" : ""}`} onClick={() => setActiveNav(id)}>
              <Icon size={16} />
              {label}
            </button>
          ))}
        </div>

        <div style={{ flex: 1 }} />
        <div style={{ background: "linear-gradient(135deg,rgba(245,158,11,0.15),rgba(239,68,68,0.1))", borderRadius: 12, padding: 12, border: "1px solid rgba(245,158,11,0.2)" }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "#f59e0b" }}>Free Plan</div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", margin: "4px 0 8px" }}>3 of 10 features used</div>
          <div style={{ height: 4, background: "rgba(255,255,255,0.1)", borderRadius: 4 }}>
            <div style={{ width: "30%", height: "100%", background: "linear-gradient(90deg,#f59e0b,#ef4444)", borderRadius: 4 }} />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, overflowY: "auto" }}>
        {/* Header */}
        <div style={{ padding: "20px 24px", display: "flex", alignItems: "center", gap: 16, borderBottom: "1px solid rgba(255,255,255,0.06)", flexShrink: 0 }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.5 }}>Dashboard</h1>
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>Welcome back! Here's your CRM overview</p>
          </div>
          <div style={{ flex: 1 }} />
          <div style={{ position: "relative" }}>
            <Search size={14} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.35)" }} />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search contacts..."
              style={{
                background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 10, padding: "8px 12px 8px 32px", fontSize: 13, color: "#fff",
                outline: "none", width: 200
              }}
            />
          </div>
          <button style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, padding: "8px 10px", cursor: "pointer", color: "rgba(255,255,255,0.6)", display: "flex" }}>
            <Bell size={16} />
          </button>
          <button style={{
            background: "linear-gradient(135deg,#f59e0b,#ef4444)", border: "none",
            borderRadius: 10, padding: "8px 16px", cursor: "pointer", color: "#fff",
            fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 6
          }}>
            <Plus size={14} /> Add Contact
          </button>
        </div>

        <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 18, flex: 1 }}>
          {/* Stat Cards */}
          <div style={{ display: "flex", gap: 14 }}>
            <StatCard icon={Users} label="Total Contacts" value="2,847" change="+12%" data={sparkData.contacts} accentColor="#60a5fa" />
            <StatCard icon={Activity} label="Active Deals" value="156" change="+8%" data={sparkData.deals} accentColor="#a78bfa" />
            <StatCard icon={DollarSign} label="Revenue" value="$89.2K" change="+23%" data={sparkData.revenue} accentColor="#4ade80" />
            <StatCard icon={Calendar} label="Meetings" value="24" change="+5%" data={sparkData.meetings} accentColor="#f59e0b" />
          </div>

          {/* Bottom panels */}
          <div style={{ display: "flex", gap: 14, flex: 1 }}>
            {/* Recent Contacts */}
            <div style={{
              flex: 1.2, background: "rgba(255,255,255,0.03)", borderRadius: 16,
              border: "1px solid rgba(255,255,255,0.07)", padding: 20, minWidth: 0
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <div style={{ fontSize: 15, fontWeight: 600 }}>Recent Contacts <span style={{ fontSize: 14 }}>👥</span></div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button className="action-btn" style={{ width: "auto", padding: "5px 10px", fontSize: 12 }}>
                    <Filter size={12} /> Filter
                  </button>
                  <button className="action-btn" style={{ width: "auto", padding: "5px 10px", fontSize: 12 }}>
                    <Download size={12} /> Export
                  </button>
                </div>
              </div>
              {filtered.length === 0 && (
                <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 13, textAlign: "center", padding: "20px 0" }}>No contacts found</div>
              )}
              {filtered.map((c, i) => (
                <div key={i} className="contact-row">
                  <div style={{
                    width: 38, height: 38, borderRadius: "50%",
                    background: `linear-gradient(135deg,rgba(245,158,11,0.3),rgba(239,68,68,0.3))`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 12, fontWeight: 700, color: "#f59e0b", flexShrink: 0
                  }}>{c.initials}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>{c.name}</div>
                    <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>{c.company} · {c.phone}</div>
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#4ade80", marginRight: 8 }}>{c.value}</div>
                  <span style={{
                    fontSize: 10, padding: "3px 8px", borderRadius: 6, fontWeight: 600,
                    background: c.status === "Active" ? "rgba(74,222,128,0.15)" : "rgba(245,158,11,0.15)",
                    color: c.status === "Active" ? "#4ade80" : "#f59e0b"
                  }}>{c.status}</span>
                </div>
              ))}
            </div>

            {/* Sales Target */}
            <div style={{
              flex: 1, background: "rgba(255,255,255,0.03)", borderRadius: 16,
              border: "1px solid rgba(255,255,255,0.07)", padding: 20
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <div style={{ fontSize: 15, fontWeight: 600 }}>Sales Target <span style={{ fontSize: 14 }}>🎯</span></div>
                <button style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.35)" }}>
                  <Settings size={15} />
                </button>
              </div>

              <div style={{ marginBottom: 24 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontSize: 13, color: "rgba(255,255,255,0.55)" }}>Monthly Target</span>
                  <span style={{ fontSize: 13, fontWeight: 700 }}>$125K</span>
                </div>
                <div style={{ height: 8, background: "rgba(255,255,255,0.08)", borderRadius: 8, overflow: "hidden" }}>
                  <div style={{ width: "68%", height: "100%", background: "linear-gradient(90deg,#4ade80,#22d3ee)", borderRadius: 8 }} />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
                  <span style={{ fontSize: 12, color: "#4ade80", fontWeight: 600 }}>$85K achieved</span>
                  <span style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>68%</span>
                </div>
              </div>

              <div style={{ marginBottom: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontSize: 13, color: "rgba(255,255,255,0.55)" }}>Quarterly Target</span>
                  <span style={{ fontSize: 13, fontWeight: 700 }}>$375K</span>
                </div>
                <div style={{ height: 8, background: "rgba(255,255,255,0.08)", borderRadius: 8, overflow: "hidden" }}>
                  <div style={{ width: "45%", height: "100%", background: "linear-gradient(90deg,#f59e0b,#ef4444)", borderRadius: 8 }} />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
                  <span style={{ fontSize: 12, color: "#f59e0b", fontWeight: 600 }}>$168K achieved</span>
                  <span style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>45%</span>
                </div>
              </div>

              <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 12, padding: 14, marginTop: 8 }}>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginBottom: 8 }}>Pipeline Value</div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  {[["Hot", "$42K", "#ef4444"], ["Warm", "$67K", "#f59e0b"], ["Cold", "$31K", "#60a5fa"]].map(([label, val, col]) => (
                    <div key={label} style={{ textAlign: "center" }}>
                      <div style={{ fontSize: 15, fontWeight: 700, color: col }}>{val}</div>
                      <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginTop: 2 }}>{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div style={{
        width: 180, background: "rgba(255,255,255,0.025)", borderLeft: "1px solid rgba(255,255,255,0.07)",
        display: "flex", flexDirection: "column", padding: "20px 12px", gap: 16, flexShrink: 0,
        position: "relative", overflowY: "auto"
      }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12 }}>Quick Actions</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {[
              [Phone, "Schedule Call", "#60a5fa"],
              [Mail, "Send Email", "#a78bfa"],
              [Calendar, "Book Meeting", "#f59e0b"],
              [StickyNote, "Add Note", "#4ade80"]
            ].map(([Icon, label, color]: any) => (
              <button key={label} className="action-btn">
                <Icon size={14} color={color} />
                <span style={{ fontSize: 12 }}>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* AI Chat Widget */}
        <div style={{
          background: "linear-gradient(135deg,rgba(245,158,11,0.1),rgba(239,68,68,0.1))",
          borderRadius: 14, border: "1px solid rgba(245,158,11,0.2)", padding: 14
        }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 10 }}>
            <div style={{ background: "linear-gradient(135deg,#f59e0b,#ef4444)", borderRadius: 10, padding: 8, display: "flex" }}>
              <Bot size={20} color="#fff" />
            </div>
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, textAlign: "center", marginBottom: 2 }}>Talk to our new AI</div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", textAlign: "center", marginBottom: 12 }}>Ask Xperia anything about your CRM</div>
          <button onClick={() => setShowChat(!showChat)} style={{
            width: "100%", background: "linear-gradient(135deg,#f59e0b,#ef4444)", border: "none",
            borderRadius: 8, padding: 8, cursor: "pointer", color: "#fff", fontSize: 12, fontWeight: 600
          }}>
            {showChat ? "Close Chat" : "Start Chat"}
          </button>
        </div>
      </div>

      {/* AI Chat Modal */}
      {showChat && <AiChat onClose={() => setShowChat(false)} />}
    </div>
  );
}
