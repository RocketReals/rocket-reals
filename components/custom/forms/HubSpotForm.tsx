/**
 * HubSpotForm — renders the newsletter HTML-embed form
 *
 * Portal  : 244114429
 * Form ID : fe4bb9fe-7ea3-4d5d-976f-d824d9af6562
 * Region  : na2
 *
 * Usage:
 *   <HubSpotForm variant="cta" />      ← NewsletterCTA section (large)
 *   <HubSpotForm variant="footer" />   ← Footer newsletter column (small)
 */
"use client";

type Variant = "cta" | "footer";

const FORM_ID = "fe4bb9fe-7ea3-4d5d-976f-d824d9af6562";
const PORTAL_ID = "244114429";
const REGION = "na2";

// ─── Per-variant style overrides (mirrors the original CSS) ───────────────────

const ctaStyles = `
[form-style="cta"] .hsfc-Form {
  background: transparent !important; border-radius: 0 !important;
  padding: 0 !important; position: relative !important;
}
[form-style="cta"] .hsfc-TextInput {
  background: transparent !important; border: none !important;
  border-radius: 0 !important; padding: 0 0 8px !important;
  border-bottom: 1px solid #999 !important; color: #fff !important;
  font-size: 24px !important; font-weight: 500 !important;
  line-height: 100% !important; height: 48px !important;
}
[form-style="cta"] .hsfc-TextInput::placeholder { color: #999 !important; }
[form-style="cta"] .hsfc-TextInput:hover,
[form-style="cta"] .hsfc-TextInput:focus {
  border-bottom: 1px solid #999 !important; box-shadow: none !important;
}
[form-style="cta"] .hsfc-FieldLabel { display: none !important; }
[form-style="cta"] .hsfc-Step__Content {
  padding: 0 !important; border: none !important;
  border-radius: 0 !important; background: transparent !important;
}
[form-style="cta"] .hsfc-Form { padding: 0 !important; background: transparent !important; }
[form-style="cta"] .hsfc-RichText p {
  color: #fff !important; font-family: Inter !important;
  font-size: 16px !important; font-weight: 400 !important;
  line-height: 120% !important; letter-spacing: -0.18px !important;
}
[form-style="cta"] .hsfc-NavigationRow__Buttons {
  position: absolute !important; top: 0 !important; right: 0 !important; margin: 0 !important;
}
[form-style="cta"] .hsfc-Row { margin: 0 !important; }
[form-style="cta"] .hsfc-Button {
  background-color: #59DD96 !important;
  color: #0D0D0E !important;
  border: none !important;
  border-radius: 8px !important;
  font-size: 16px !important; padding: 10px 20px !important;
  font-weight: 700 !important; line-height: 100% !important; font-family: Inter !important;
  cursor: pointer !important; transition: opacity 0.2s ease !important;
}
[form-style="cta"] .hsfc-Button:hover { opacity: 0.85 !important; }
[form-style="cta"] .hsfc-NavigationRow { height: 0 !important; margin: 0 !important; }
`;

const footerStyles = `
[form-style="footer"] .hsfc-Form {
  background: transparent !important; border-radius: 0 !important;
  padding: 0 !important; position: relative !important;
}
[form-style="footer"] .hsfc-TextInput {
  background: transparent !important; border: none !important;
  border-radius: 0 !important; padding: 0 0 8px !important;
  border-bottom: 1px solid #fff !important; color: #fff !important;
  font-size: 16px !important; font-weight: 500 !important;
  line-height: 100% !important; height: 24px !important;
}
[form-style="footer"] .hsfc-TextInput::placeholder { color: #ccc !important; }
[form-style="footer"] .hsfc-TextInput:hover,
[form-style="footer"] .hsfc-TextInput:focus {
  border-bottom: 1px solid #fff !important; box-shadow: none !important;
}
[form-style="footer"] .hsfc-FieldLabel { display: none !important; }
[form-style="footer"] .hsfc-Step__Content {
  padding: 0 !important; border: none !important;
  border-radius: 0 !important; background: transparent !important;
}
[form-style="footer"] .hsfc-Form { padding: 0 !important; background: transparent !important; }
[form-style="footer"] .hsfc-RichText p {
  color: #fff !important; font-family: Inter !important;
  font-size: 16px !important; font-weight: 400 !important;
  line-height: 120% !important; letter-spacing: -0.18px !important;
}
[form-style="footer"] .hsfc-NavigationRow__Buttons {
  position: absolute !important; top: 0 !important; right: 0 !important; margin: 0 !important;
}
[form-style="footer"] .hsfc-Row { margin: 0 !important; }
[form-style="footer"] .hsfc-Button {
  background-color: #59DD96 !important;
  color: #0D0D0E !important;
  border: none !important;
  border-radius: 6px !important;
  font-size: 14px !important; padding: 7px 14px !important;
  font-weight: 700 !important; line-height: 100% !important; font-family: Inter !important;
  cursor: pointer !important; transition: opacity 0.2s ease !important;
}
[form-style="footer"] .hsfc-Button:hover { opacity: 0.85 !important; }
[form-style="footer"] .hsfc-NavigationRow { height: 0 !important; margin: 0 !important; }
`;

export default function HubSpotForm({ variant }: { variant: Variant }) {
  const styles = variant === "cta" ? ctaStyles : footerStyles;

  return (
    <>
      {/* Scoped override styles for this form variant */}
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      <div form-style={variant} className="hs-form-embed w-embed">
        <div
          className="hs-form-html"
          data-region={REGION}
          data-form-id={FORM_ID}
          data-portal-id={PORTAL_ID}
        />
      </div>
    </>
  );
}
