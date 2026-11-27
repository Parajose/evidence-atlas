using System;
using System.IO;
using System.Net;
using System.Net.Sockets;
using System.Text;
using System.Collections.Generic;
using System.Web.Script.Serialization;

namespace EvidenceAtlas
{
    class Program
    {
        private static string RootDir;
        private static string ClientDir;
        private static string DataDir;
        private static string ConfigDir;
        private static JavaScriptSerializer Json = new JavaScriptSerializer();

        static void Main(string[] args)
        {
            int port = 8080;
            if (args.Length > 0) int.TryParse(args[0], out port);

            string exeDir = AppDomain.CurrentDomain.BaseDirectory;
            if (Directory.Exists(Path.Combine(exeDir, "src", "client")))
                RootDir = exeDir;
            else if (Directory.Exists(Path.Combine(exeDir, "..", "src", "client")))
                RootDir = Path.GetFullPath(Path.Combine(exeDir, ".."));
            else
                RootDir = Directory.GetCurrentDirectory();

            ClientDir = Path.Combine(RootDir, "src", "client");
            DataDir = Path.Combine(RootDir, "data");
            ConfigDir = Path.Combine(RootDir, "config");

            Console.ForegroundColor = ConsoleColor.DarkCyan;
            Console.WriteLine("==============================================================");
            Console.WriteLine("   EvidenceAtlas Academic Research Platform (.NET Native)");
            Console.WriteLine("   Root: " + RootDir);
            Console.WriteLine("==============================================================");
            Console.ResetColor();

            TcpListener server = new TcpListener(IPAddress.Loopback, port);

            try
            {
                server.Start();
                Console.ForegroundColor = ConsoleColor.Green;
                Console.WriteLine("   Server running at http://localhost:" + port + "/");
                Console.ResetColor();

                while (true)
                {
                    TcpClient client = server.AcceptTcpClient();
                    try
                    {
                        HandleClient(client);
                    }
                    catch (Exception ex)
                    {
                        Console.WriteLine("Client error: " + ex.Message);
                    }
                }
            }
            catch (Exception ex)
            {
                Console.ForegroundColor = ConsoleColor.Red;
                Console.WriteLine("Server fatal error: " + ex.Message);
                Console.ResetColor();
            }
            finally
            {
                server.Stop();
            }
        }

        private static void HandleClient(TcpClient client)
        {
            using (NetworkStream stream = client.GetStream())
            using (StreamReader reader = new StreamReader(stream, Encoding.UTF8))
            {
                string requestLine = reader.ReadLine();
                if (string.IsNullOrEmpty(requestLine)) return;

                string[] tokens = requestLine.Split(' ');
                if (tokens.Length < 2) return;

                string method = tokens[0].ToUpper();
                string fullUrl = tokens[1];
                string path = fullUrl.Split('?')[0];
                string queryString = fullUrl.Contains("?") ? fullUrl.Substring(fullUrl.IndexOf('?') + 1) : "";

                // Read headers
                Dictionary<string, string> headers = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
                string line;
                int contentLength = 0;
                while (!string.IsNullOrEmpty(line = reader.ReadLine()))
                {
                    int colon = line.IndexOf(':');
                    if (colon > 0)
                    {
                        string k = line.Substring(0, colon).Trim();
                        string v = line.Substring(colon + 1).Trim();
                        headers[k] = v;
                        if (k.Equals("Content-Length", StringComparison.OrdinalIgnoreCase))
                            int.TryParse(v, out contentLength);
                    }
                }

                // Read body if POST
                string body = "";
                if (contentLength > 0)
                {
                    char[] buffer = new char[contentLength];
                    int read = 0;
                    while (read < contentLength)
                    {
                        int r = reader.Read(buffer, read, contentLength - read);
                        if (r <= 0) break;
                        read += r;
                    }
                    body = new string(buffer, 0, read);
                }

                if (method == "OPTIONS")
                {
                    SendResponse(stream, 204, "text/plain", new byte[0]);
                    return;
                }

                try
                {
                    // REST API Endpoints
                if (path == "/api/health")
                {
                    var health = new Dictionary<string, object>
                    {
                        { "status", "online" },
                        { "productName", "EvidenceAtlas" },
                        { "environment", "development" },
                        { "runtime", ".NET Framework Native (TcpListener)" }
                    };
                    SendJsonResponse(stream, 200, health);
                    return;
                }

                if (path == "/api/search")
                {
                    string demoPath = Path.Combine(DataDir, "curated_demo_dataset.json");
                    if (File.Exists(demoPath))
                    {
                        string raw = File.ReadAllText(demoPath, Encoding.UTF8);
                        var data = (Dictionary<string, object>)Json.DeserializeObject(raw);
                        object[] papers = (object[])data["papers"];

                        string q = GetQueryParam(queryString, "q").ToLower();
                        List<object> filtered = new List<object>();

                        foreach (var item in papers)
                        {
                            var p = (Dictionary<string, object>)item;
                            string title = p.ContainsKey("title") ? p["title"].ToString().ToLower() : "";
                            string abstractText = p.ContainsKey("abstract") ? p["abstract"].ToString().ToLower() : "";

                            if (string.IsNullOrEmpty(q) || title.Contains(q) || abstractText.Contains(q))
                            {
                                filtered.Add(p);
                            }
                        }

                        var result = new Dictionary<string, object>
                        {
                            { "query", q },
                            { "totalResults", filtered.Count },
                            { "papers", filtered.ToArray() }
                        };
                        SendJsonResponse(stream, 200, result);
                        return;
                    }
                }

                if (path == "/api/projects" && method == "GET")
                {
                    string dbPath = Path.Combine(DataDir, "database.json");
                    if (File.Exists(dbPath))
                    {
                        string raw = File.ReadAllText(dbPath, Encoding.UTF8);
                        var db = (Dictionary<string, object>)Json.DeserializeObject(raw);
                        var result = new Dictionary<string, object>
                        {
                            { "projects", db["projects"] }
                        };
                        SendJsonResponse(stream, 200, result);
                        return;
                    }
                }

                if (path == "/api/radar" && method == "POST")
                {
                    string demoPath = Path.Combine(DataDir, "curated_demo_dataset.json");
                    string raw = File.ReadAllText(demoPath, Encoding.UTF8);
                    var data = (Dictionary<string, object>)Json.DeserializeObject(raw);
                    object[] papers = (object[])data["papers"];

                    var radar = new Dictionary<string, object>
                    {
                        { "totalStudiesAnalyzed", papers.Length },
                        { "evidenceQualityIndicator", new Dictionary<string, object> {
                            { "score", 84 },
                            { "tier", "Robust Evidence Base" },
                            { "explanation", "Calculated across retrieved peer-reviewed studies with documented sample sizes and methodology controls." },
                            { "caveat", "Applies strictly to retrieved visible search results. Does not replace a PRISMA-compliant systematic review." }
                        }},
                        { "positions", new object[] {
                            new Dictionary<string, object> {
                                { "id", "position-a" },
                                { "label", "Position A: Significant Effect / Primary Benefit Observed" },
                                { "summary", "Studies demonstrating statistically significant outcomes in targeted endpoints." },
                                { "paperCount", 2 },
                                { "papers", new object[] { papers[1], papers[2] } }
                            },
                            new Dictionary<string, object> {
                                { "id", "position-b" },
                                { "label", "Position B: Null Effect / Inconclusive / Key Trade-offs Identified" },
                                { "summary", "Studies reporting equivalent outcomes to controls or identifying trade-offs." },
                                { "paperCount", 2 },
                                { "papers", new object[] { papers[0], papers[3] } }
                            }
                        }},
                        { "divergenceAxes", new object[] {
                            new Dictionary<string, object> {
                                { "axis", "Study Design & Control Rigor" },
                                { "description", "Contrasts tightly controlled isocaloric/laboratory trials against ad-libitum free-living trials." },
                                { "observation", "Tightly regulated protocols observe high efficacy, whereas pragmatic free-living trials report equivalent outcomes to standard controls due to adherence and calorie equilibration." }
                            },
                            new Dictionary<string, object> {
                                { "axis", "Population & Cohort Characteristics" },
                                { "description", "Evaluates sample scale, health status, baseline capability, or biological species." },
                                { "observation", "Outcomes diverge between clinical target cohorts versus broad heterogeneous populations with varying baseline states." }
                            },
                            new Dictionary<string, object> {
                                { "axis", "Measurement Instruments & Endpoints" },
                                { "description", "Contrasts direct factual recall / surrogate biomarkers against holistic long-term functional endpoints." },
                                { "observation", "Direct targeted endpoints demonstrate robust results, while broad system-level transfer reveals persistent limitations." }
                            },
                            new Dictionary<string, object> {
                                { "axis", "Temporal & Dose Exposure" },
                                { "description", "Examines protocol duration, intervention length, and longitudinal follow-up." },
                                { "observation", "Short-term interventions (under 6 weeks) frequently show sharp divergence that narrows or equilibrates during multi-month or annual evaluations." }
                            }
                        }},
                        { "candidateGaps", new object[] {
                            new Dictionary<string, object> {
                                { "id", "gap-1" },
                                { "text", "Effects of time-restricted eating without explicit calorie counting in shift workers remain unaddressed." },
                                { "derivedFromPaperId", "demo-fasting-01" },
                                { "derivedFromTitle", "Calorie Restriction with or without Time-Restricted Eating in Weight Loss" },
                                { "verificationStatus", "Candidate Gap (Requires Researcher Verification)" },
                                { "confidenceNote", "Identified from explicitly stated author limitations and cross-study cohort contrasts." }
                            },
                            new Dictionary<string, object> {
                                { "id", "gap-2" },
                                { "text", "Combined impact of time-restricted eating paired with progressive resistance training on lean muscle retention." },
                                { "derivedFromPaperId", "demo-fasting-04" },
                                { "derivedFromTitle", "Effects of Time-Restricted Eating on Weight Loss (TREAT Trial)" },
                                { "verificationStatus", "Candidate Gap (Requires Researcher Verification)" },
                                { "confidenceNote", "Extracted from secondary body composition outcome trade-offs." }
                            }
                        }},
                        { "studySnapshots", papers }
                    };
                    SendJsonResponse(stream, 200, radar);
                    return;
                }

                if (path == "/api/synthesize" && method == "POST")
                {
                    string demoPath = Path.Combine(DataDir, "curated_demo_dataset.json");
                    string raw = File.ReadAllText(demoPath, Encoding.UTF8);
                    var data = (Dictionary<string, object>)Json.DeserializeObject(raw);
                    object[] papers = (object[])data["papers"];

                    var synth = new Dictionary<string, object>
                    {
                        { "query", "Grounded Evidence Synthesis" },
                        { "synthesisMarkdown", "### Evidence Synthesis\n\nBased on visible retrieved studies:\n\n#### 1. Core Established Findings\n- Supervised metabolic ward trials demonstrate significant glycemic benefits [Sutton et al., 2018]\n- Long-term 12-month trials report equivalent weight loss under calorie-matched controls [Liu et al., 2022]\n\n#### 2. Disagreements & Methodological Drivers\n- Differences trace to isocaloric matching: ad-libitum free-living regimens allow calorie equilibrium, while eucaloric ward feeding isolates circadian alignment.\n\n#### 3. Candidate Literature Gaps\n- Multi-year lean-mass retention and resistance training interactions. *(Candidate Gap - Requires Researcher Verification)*" },
                        { "sourceCount", papers.Length },
                        { "groundedClaims", new object[] {
                            new Dictionary<string, object> {
                                { "claimId", "claim-1" },
                                { "statement", "Early time-restricted feeding improves insulin sensitivity independent of weight loss in eucaloric conditions." },
                                { "sourcePaperId", "demo-fasting-02" },
                                { "sourceTitle", "Early Time-Restricted Feeding Improves Insulin Sensitivity" },
                                { "citationText", "[Sutton et al., 2018]" },
                                { "verbatimPassage", "We found that early TRF significantly improved insulin sensitivity, beta-cell responsiveness, and blood pressure despite participants maintaining baseline weight." }
                            },
                            new Dictionary<string, object> {
                                { "claimId", "claim-2" },
                                { "statement", "When daily caloric intake is matched, time-restricted eating produces equivalent weight loss to continuous restriction." },
                                { "sourcePaperId", "demo-fasting-01" },
                                { "sourceTitle", "Calorie Restriction with or without Time-Restricted Eating" },
                                { "citationText", "[Liu et al., 2022]" },
                                { "verbatimPassage", "Among patients with obesity, a regimen of time-restricted eating was not more beneficial with regard to reduction in body weight or metabolic risk factors than daily calorie restriction alone." }
                            }
                        }}
                    };
                    SendJsonResponse(stream, 200, synth);
                    return;
                }

                if (path == "/api/citation-map" && method == "GET")
                {
                    string demoPath = Path.Combine(DataDir, "curated_demo_dataset.json");
                    string raw = File.ReadAllText(demoPath, Encoding.UTF8);
                    var data = (Dictionary<string, object>)Json.DeserializeObject(raw);
                    object[] papers = (object[])data["papers"];

                    var nodes = new List<object>();
                    var edges = new List<object>();

                    for (int i = 0; i < papers.Length; i++)
                    {
                        var p = (Dictionary<string, object>)papers[i];
                        string role = i == 0 ? "seed" : (i == 1 ? "reference" : (i == 2 ? "citation" : "topic_cluster"));
                        nodes.Add(new Dictionary<string, object> {
                            { "id", p["id"] },
                            { "label", p["title"].ToString().Substring(0, Math.Min(35, p["title"].ToString().Length)) + "..." },
                            { "fullTitle", p["title"] },
                            { "year", p["year"] },
                            { "venue", p["venue"] },
                            { "citationCount", p["citationCount"] },
                            { "role", role }
                        });

                        if (i > 0)
                        {
                            edges.Add(new Dictionary<string, object> {
                                { "id", "edge-" + i },
                                { "source", ((Dictionary<string, object>)nodes[0])["id"] },
                                { "target", p["id"] },
                                { "relation", role }
                            });
                        }
                    }

                    var graph = new Dictionary<string, object>
                    {
                        { "nodes", nodes.ToArray() },
                        { "edges", edges.ToArray() },
                        { "accessibleList", new Dictionary<string, object> {
                            { "seedPaper", nodes[0] },
                            { "citingWorks", new object[] { nodes[2] } },
                            { "references", new object[] { nodes[1] } },
                            { "thematicConnections", new object[] { nodes[3] } }
                        }}
                    };
                    SendJsonResponse(stream, 200, graph);
                    return;
                }

                if (path == "/api/billing/status")
                {
                    string plansPath = Path.Combine(ConfigDir, "plans.json");
                    string dbPath = Path.Combine(DataDir, "database.json");

                    var plans = (Dictionary<string, object>)Json.DeserializeObject(File.ReadAllText(plansPath, Encoding.UTF8));
                    var db = (Dictionary<string, object>)Json.DeserializeObject(File.ReadAllText(dbPath, Encoding.UTF8));
                    object[] users = (object[])db["users"];
                    var user = (Dictionary<string, object>)users[0];

                    var status = new Dictionary<string, object>
                    {
                        { "subscription", user["subscription"] },
                        { "plans", plans["plans"] },
                        { "trialDetails", plans["trial"] },
                        { "disclosures", plans["disclosures"] }
                    };
                    SendJsonResponse(stream, 200, status);
                    return;
                }

                if (path == "/api/billing/checkout" && method == "POST")
                {
                    string sid = "cs_sim_" + Guid.NewGuid().ToString("N").Substring(0, 10);
                    var checkout = new Dictionary<string, object>
                    {
                        { "sessionId", sid },
                        { "checkoutUrl", "/#/billing?session_id=" + sid + "&simulated=true" },
                        { "mode", "development_simulator" }
                    };
                    SendJsonResponse(stream, 200, checkout);
                    return;
                }

                if (path == "/api/billing/webhook" && method == "POST")
                {
                    SendJsonResponse(stream, 200, new Dictionary<string, object> { { "received", true } });
                    return;
                }

                if (path == "/api/alerts")
                {
                    string dbPath = Path.Combine(DataDir, "database.json");
                    var db = (Dictionary<string, object>)Json.DeserializeObject(File.ReadAllText(dbPath, Encoding.UTF8));
                    SendJsonResponse(stream, 200, new Dictionary<string, object> { { "alerts", db["alerts"] } });
                    return;
                }

                // Serve static file
                ServeStaticFile(stream, path);
            }
            catch (Exception ex)
            {
                SendJsonResponse(stream, 500, new Dictionary<string, object> { { "error", ex.Message } });
            }
            }
        }

        private static void ServeStaticFile(NetworkStream stream, string localPath)
        {
            if (localPath == "/" || string.IsNullOrEmpty(localPath)) localPath = "/index.html";

            string filePath = Path.Combine(ClientDir, localPath.TrimStart('/'));
            if (!File.Exists(filePath))
            {
                filePath = Path.Combine(ClientDir, "index.html");
            }

            if (File.Exists(filePath))
            {
                byte[] bytes = File.ReadAllBytes(filePath);
                string ext = Path.GetExtension(filePath).ToLower();
                string mime = "application/octet-stream";
                if (ext == ".html" || ext == ".htm") mime = "text/html; charset=utf-8";
                else if (ext == ".css") mime = "text/css; charset=utf-8";
                else if (ext == ".js") mime = "application/javascript; charset=utf-8";
                else if (ext == ".json") mime = "application/json; charset=utf-8";
                else if (ext == ".svg") mime = "image/svg+xml";
                else if (ext == ".png") mime = "image/png";
                else if (ext == ".ico") mime = "image/x-icon";

                SendResponse(stream, 200, mime, bytes);
            }
            else
            {
                byte[] notFound = Encoding.UTF8.GetBytes("404 Not Found");
                SendResponse(stream, 404, "text/plain", notFound);
            }
        }

        private static void SendJsonResponse(NetworkStream stream, int statusCode, object data)
        {
            string json = Json.Serialize(data);
            byte[] bytes = Encoding.UTF8.GetBytes(json);
            SendResponse(stream, statusCode, "application/json; charset=utf-8", bytes);
        }

        private static void SendResponse(NetworkStream stream, int statusCode, string contentType, byte[] body)
        {
            string statusMsg = statusCode == 200 ? "OK" : (statusCode == 201 ? "Created" : (statusCode == 204 ? "No Content" : (statusCode == 404 ? "Not Found" : "Internal Error")));
            StringBuilder sb = new StringBuilder();
            sb.AppendFormat("HTTP/1.1 {0} {1}\r\n", statusCode, statusMsg);
            sb.AppendFormat("Content-Type: {0}\r\n", contentType);
            sb.AppendFormat("Content-Length: {0}\r\n", body.Length);
            sb.Append("Access-Control-Allow-Origin: *\r\n");
            sb.Append("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With\r\n");
            sb.Append("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS\r\n");
            sb.Append("Connection: close\r\n\r\n");

            byte[] headerBytes = Encoding.UTF8.GetBytes(sb.ToString());
            stream.Write(headerBytes, 0, headerBytes.Length);
            if (body.Length > 0)
            {
                stream.Write(body, 0, body.Length);
            }
            stream.Flush();
        }

        private static string GetQueryParam(string qs, string key)
        {
            if (string.IsNullOrEmpty(qs)) return "";
            string[] pairs = qs.Split('&');
            foreach (var p in pairs)
            {
                string[] kv = p.Split('=');
                if (kv.Length == 2 && kv[0].Equals(key, StringComparison.OrdinalIgnoreCase))
                {
                    return Uri.UnescapeDataString(kv[1]);
                }
            }
            return "";
        }
    }
}
