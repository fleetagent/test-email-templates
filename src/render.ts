import mjml2html from "mjml";
import Handlebars from "handlebars";
import { templates } from "./templates/index";

export function renderTemplate(templateId: string, variables: Record<string, string>): string {
  const mjmlSource = templates[templateId];
  if (!mjmlSource) throw new Error(`Template not found: ${templateId}`);

  const compiled = Handlebars.compile(mjmlSource);
  const mjmlWithVars = compiled(variables);
  const { html, errors } = mjml2html(mjmlWithVars);

  if (errors.length > 0) {
    throw new Error(`MJML errors: ${errors.map((e) => e.message).join(", ")}`);
  }

  return html;
}
