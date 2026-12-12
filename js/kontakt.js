// Kontaktformular im Beispielprojekt: prüft die Pflichtfelder und zeigt eine
// Meldung an. Es werden keine Daten gesendet oder gespeichert.
(function () {
  var form = document.getElementById("kontaktForm");
  var meldung = document.getElementById("formMeldung");
  if (!form || !meldung) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    form.classList.add("was-validated");

    if (!form.checkValidity()) {
      meldung.className = "form-meldung fehler";
      meldung.textContent = "Bitte füllen Sie alle Pflichtfelder korrekt aus.";
      return;
    }

    var vorname = form.elements.vorname.value.trim();
    meldung.className = "form-meldung erfolg";
    meldung.textContent =
      "Danke, " + vorname + "! Dies ist ein Beispielprojekt – Ihre Nachricht wurde nicht gesendet.";
    form.reset();
    form.classList.remove("was-validated");
  });
})();
