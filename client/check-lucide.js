import * as lucide from "lucide-react";
const keys = Object.keys(lucide);
console.log("Matches for github:", keys.filter(k => k.toLowerCase().includes("github")));
console.log("Matches for twitter:", keys.filter(k => k.toLowerCase().includes("twitter")));
console.log("Matches for linkedin:", keys.filter(k => k.toLowerCase().includes("linkedin")));
console.log("Matches for facebook:", keys.filter(k => k.toLowerCase().includes("facebook")));
