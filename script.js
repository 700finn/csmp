(function(){
  function copy(text, btn, label){
    function done(){ if(btn){ btn.textContent = "Kopiert ✓"; setTimeout(function(){ btn.textContent = label; }, 1800); } }
    try{
      if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(text).then(done, fallback); }
      else fallback();
    }catch(e){ fallback(); }
    function fallback(){
      var t = document.createElement("textarea"); t.value = text; document.body.appendChild(t); t.select();
      try{ document.execCommand("copy"); done(); }catch(e){}
      document.body.removeChild(t);
    }
  }
  var ipBtn = document.getElementById("copyIp");
  ipBtn.addEventListener("click", function(){ copy(document.getElementById("ipText").textContent, ipBtn, "Kopieren"); });

  var $ = function(id){ return document.getElementById(id); };
  $("submit").addEventListener("click", function(){
    var mc = $("mc").value.trim(), dc = $("dc").value.trim(), age = $("age").value.trim(), why = $("why").value.trim();
    var err = $("err");
    if(!mc || !dc || !age || !why){ err.textContent = "Bitte fülle alle Pflichtfelder (*) aus."; return; }
    if(!$("rules").checked){ err.textContent = "Du musst die Regeln akzeptieren."; return; }
    err.textContent = "";
    var text = [
      "SCRIPTED SMP – BEWERBUNG",
      "------------------------",
      "Minecraft-Name: " + mc,
      "Discord: " + dc,
      "Alter: " + age,
      "Edition: " + $("edition").value,
      "Spielzeit/Woche: " + $("hours").value,
      "Aufnahme/Streaming: " + $("rec").value,
      "",
      "Erfahrung:",
      $("exp").value.trim() || "–",
      "",
      "Warum ich?",
      why,
      "",
      "Regeln akzeptiert: Ja"
    ].join("\n");
    $("out").value = text;
    $("result").style.display = "block";
    $("result").scrollIntoView({behavior:"smooth", block:"center"});
  });
  var co = $("copyOut");
  co.addEventListener("click", function(){ var o = $("out"); o.select(); copy(o.value, co, "Text kopieren"); });
})();
