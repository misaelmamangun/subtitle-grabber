
const container = document.getElementById("list");
const clearBtn = document.getElementById("clearAll");

clearBtn.onclick = () => {
  chrome.storage.local.set({ subtitles: [] }, () => {
    container.innerHTML = "Subtitle list cleared.";
  });
};

chrome.storage.local.get("subtitles", (data)=>{

const subs=data.subtitles||[];

if(subs.length===0){
container.innerHTML="No subtitles detected yet. Play the video first.";
return;
}

subs.forEach(url=>{

const div=document.createElement("div");
div.className="subtitle";

const name=url.split("/").pop();

const title=document.createElement("div");
title.textContent=name;

const urlText=document.createElement("div");
urlText.className="url";
urlText.textContent=url;

const downloadBtn=document.createElement("button");
downloadBtn.textContent="Download";

downloadBtn.onclick=()=>{
chrome.downloads.download({url:url});
};

const copyBtn=document.createElement("button");
copyBtn.textContent="Copy Link";

copyBtn.onclick=()=>{
navigator.clipboard.writeText(url);
copyBtn.textContent="Copied!";
setTimeout(()=>copyBtn.textContent="Copy Link",1500);
};

const showTextBtn=document.createElement("button");
showTextBtn.textContent="Show Text";

showTextBtn.onclick=()=>{
const viewerUrl = "https://www.textise.net/showText.aspx?strURL=" + encodeURIComponent(url);
chrome.tabs.create({ url: viewerUrl });
};

div.appendChild(title);
div.appendChild(downloadBtn);
div.appendChild(copyBtn);
div.appendChild(showTextBtn);
div.appendChild(urlText);

container.appendChild(div);

});

});
