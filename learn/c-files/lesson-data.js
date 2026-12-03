// Our own lesson: file handling in C (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function sc(fileText, fc, prog, note) { return S(H.box("prog", 20, 60, prog, { w: 150, h: 60, c: "sm in" }), H.box("file", 300, 40, fileText, { w: 160, h: 100, c: "code " + (fc || ""), sub: "marks.txt" }), H.note("n", 180, note)); }
  var scenes = [
    sc("", "ghost", "program", "Files keep data after the program ends"),
    sc("", "ghost", "fp = fopen(…, \"w\")", "fopen opens a file and returns a FILE pointer (NULL if it fails)"),
    sc("Asha 92\nRavi 81", "hit", "fprintf(fp, …)", "fprintf writes text, just like printf"),
    sc("Asha 92\nRavi 81", "", "fclose(fp)", "fclose saves and releases the file"),
    sc("Asha 92\nRavi 81", "in", "fgets(line, …, fp)", "Open with \"r\" and read line by line until fgets returns NULL"),
    S(H.text("t1", 30, 30, "\"r\" read · \"w\" write (erases!) · \"a\" append", "an-title", 440), H.text("t2", 30, 64, "\"rb\" / \"wb\" for binary files (fread, fwrite)", "an-title", 440), H.text("t3", 30, 98, "Always check fopen for NULL, always fclose", "an-title", 440))
  ];
  scenes[1].line = [1, 2]; scenes[2].line = [3]; scenes[3].line = [4]; scenes[4].line = [5, 6, 7];
  return {
    id: "c-files", course: "c:3:0", topics: { c: ["File handling"] }, scenes: scenes,
    vintro: "File handling in C, in one minute.",
    code: ["FILE *fp = fopen(\"marks.txt\", \"w\");", "if (fp == NULL) { perror(\"fopen\"); return 1; }", "fprintf(fp, \"%s %d\\n\", \"Asha\", 92);", "fclose(fp);", "fp = fopen(\"marks.txt\", \"r\");", "char line[100];", "while (fgets(line, sizeof line, fp) != NULL) printf(\"%s\", line);"],
    en: { title: "File handling in C", crumb: "C Programming › Structs and files › File handling", codeh: "C",
      desc: "A free animated lesson on file handling in C: fopen, fprintf, fgets, fclose, file modes and error checks.",
      end: "Open, check for NULL, read or write, close. The same four steps every time.",
      steps: [
        { v: "Variables vanish when a program ends. Files keep data for next time.", h: "Why files", t: "c", b: "<p>Files store data permanently: marks, settings, logs.</p>", say: "Data that stays." },
        { v: "fopen opens a file and returns a FILE pointer. If it fails, it returns NULL, so check it.", h: "fopen", t: "k", b: "<p><code>fopen(\"marks.txt\", \"w\")</code>. It fails if the folder is missing or you lack permission. <code>perror</code> prints why.</p>", say: "Check for NULL." },
        { v: "fprintf writes text into the file, just like printf writes to the screen.", h: "Write with fprintf", t: "t", b: "<p><code>fprintf(fp, \"%s %d\\n\", name, marks)</code>. <code>fputs</code> writes a plain string.</p>", say: "Two lines written." },
        { v: "fclose saves everything and releases the file.", h: "fclose", t: "k", b: "<p>Data is buffered; <code>fclose</code> (or <code>fflush</code>) makes sure it reaches the disk. Forgetting it can lose data.</p>", say: "Always close." },
        { v: "To read, open with r, and read one line at a time with fgets, until it returns NULL.", h: "Read with fgets", t: "k", b: "<p><code>fgets</code> stops at the end of a line or the buffer size, so it is safe. <code>fscanf</code> reads formatted values.</p>", say: "Line by line." },
        { v: "Mode w erases the file. Mode a adds to the end. Add b for binary files.", h: "File modes", t: "k", b: "<p><code>\"w\"</code> wipes existing content: use <code>\"a\"</code> to append. Binary data uses <code>fread</code>/<code>fwrite</code>.</p>", say: "w erases, a appends." }
      ] }
  };
})();
