import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { TEXTES, formaterDate, formaterHeure, langueInitiale, traduire } from "../js/i18n.js";

describe("TEXTES", () => {
  it("should_define_the_same_keys_in_french_and_tamil", () => {
    assert.deepEqual(Object.keys(TEXTES.ta).sort(), Object.keys(TEXTES.fr).sort());
  });
});

describe("traduire", () => {
  it("should_return_french_text", () => {
    assert.equal(traduire("fr", "rsvp-present"), "Présent");
  });

  it("should_return_tamil_text", () => {
    assert.equal(traduire("ta", "rsvp-present"), "வருகை");
  });

  it("should_fall_back_to_french_when_language_is_unknown", () => {
    assert.equal(traduire("en", "rsvp-present"), "Présent");
  });

  it("should_return_the_key_when_text_is_missing", () => {
    assert.equal(traduire("fr", "cle-inconnue"), "cle-inconnue");
  });

  it("should_replace_parameters", () => {
    assert.equal(traduire("fr", "rsvp-limite", { date: "28 janvier 2027" }), "Merci de confirmer votre présence avant le 28 janvier 2027.");
  });

  it("should_keep_marker_when_parameter_is_missing", () => {
    assert.equal(traduire("fr", "rsvp-limite"), "Merci de confirmer votre présence avant le {date}.");
  });
});

describe("langueInitiale", () => {
  it("should_keep_stored_language_when_supported", () => {
    assert.equal(langueInitiale("ta"), "ta");
  });

  it("should_return_french_when_nothing_is_stored", () => {
    assert.equal(langueInitiale(null), "fr");
  });

  it("should_use_link_language_over_stored_language", () => {
    assert.equal(langueInitiale("fr", "ta"), "ta");
  });

  it("should_ignore_unsupported_link_language", () => {
    assert.equal(langueInitiale("ta", "de"), "ta");
  });

  it("should_return_french_when_stored_language_is_unsupported", () => {
    assert.equal(langueInitiale("de"), "fr");
  });
});

describe("formaterDate", () => {
  it("should_format_date_in_french", () => {
    assert.equal(formaterDate("2027-01-28", "fr"), "28 janvier 2027");
  });

  it("should_format_date_in_tamil", () => {
    assert.match(formaterDate("2027-01-28", "ta"), /ஜனவரி/);
  });

  it("should_format_only_the_date_of_a_date_with_time", () => {
    assert.equal(formaterDate("2027-01-01T07:00", "fr"), "1 janvier 2027");
  });

  it("should_format_date_in_french_when_language_is_unknown", () => {
    assert.equal(formaterDate("2027-03-01", "en"), "1 mars 2027");
  });
});

describe("formaterHeure", () => {
  it("should_format_whole_hour_in_french", () => {
    assert.equal(formaterHeure("2027-01-01T07:00", "fr"), "7 h");
  });

  it("should_format_hour_with_minutes_in_french", () => {
    assert.equal(formaterHeure("2027-01-01T19:30", "fr"), "19 h 30");
  });

  it("should_format_whole_hour_in_tamil", () => {
    assert.equal(formaterHeure("2027-01-01T07:00", "ta"), "7");
  });

  it("should_format_hour_with_minutes_in_tamil", () => {
    assert.equal(formaterHeure("2027-01-01T07:30", "ta"), "7:30");
  });
});
