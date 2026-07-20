import { Application } from '../types';

export interface ExportResult {
  spreadsheetId: string;
  spreadsheetUrl: string;
}

/**
 * Creates a new Google Sheet and populates it with candidate applications.
 * @param accessToken The OAuth2 access token for Google Workspace.
 * @param applications The array of candidate applications to export.
 */
export async function exportToGoogleSheets(
  accessToken: string,
  applications: Application[]
): Promise<ExportResult> {
  // 1. Create a new Spreadsheet
  const createResponse = await fetch('https://sheets.googleapis.com/v4/spreadsheets', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      properties: {
        title: `Candidatures L'EXTERNE - ${new Date().toLocaleDateString('fr-FR')} ${new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}`,
      },
    }),
  });

  if (!createResponse.ok) {
    const errText = await createResponse.text();
    console.error('Error creating spreadsheet:', errText);
    throw new Error(`Erreur lors de la création de la feuille Google Sheets : ${createResponse.statusText}`);
  }

  const spreadsheet = await createResponse.json();
  const { spreadsheetId, spreadsheetUrl } = spreadsheet;

  if (!spreadsheetId) {
    throw new Error('Aucun ID de feuille de calcul n\'a été renvoyé par Google.');
  }

  // 2. Format the application data rows
  const headers = [
    "Date d'inscription",
    "Nom complet",
    "Email",
    "WhatsApp",
    "Université / Faculté",
    "Niveau d'études",
    "Choix de Parcours",
    "Statut de Candidature",
    "Rôles ciblés (Éditorial)",
    "Niveaux d'intérêt",
    "Modules de prédilection",
    "Portfolio / Liens",
    "Outils maîtrisés",
    "Dispo Hebdo (Éditorial)",
    "Motivation (Éditorial)",
    "Comité sollicité (Comité)",
    "Dispo Hebdo (Comité)",
    "Motivation (Comité)",
    "Projet Marquant",
    "Engagement Long Terme",
    "Notes du Recruteur"
  ];

  const rows = applications.map((app) => [
    new Date(app.createdAt).toLocaleString('fr-FR'),
    app.fullname || '',
    app.email || '',
    app.whatsapp || '',
    app.university || '',
    app.statusYear || '',
    app.pathChoice === 'editorial'
      ? 'Équipe Livres'
      : app.pathChoice === 'community'
      ? 'Comité Communauté'
      : 'Double Contribution (Les deux)',
    app.status === 'pending'
      ? 'En attente'
      : app.status === 'review'
      ? "À l'étude"
      : app.status === 'accepted'
      ? 'Accepté'
      : 'Refusé',
    (app.edRoles || []).join(', '),
    (app.edLevels || []).join(', '),
    (app.edModules || []).join(', '),
    app.edPortfolio || '',
    (app.edTools || []).join(', '),
    app.edHours || '',
    app.edWhy || '',
    app.coCommittee || '',
    app.coHours || '',
    app.coWhy || '',
    app.tmProject || '',
    app.tmLongterm || '',
    app.notes || '',
  ]);

  const values = [headers, ...rows];

  // 3. Write data to sheet (default sheet range "A1")
  const updateResponse = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/A1?valueInputOption=USER_ENTERED`,
    {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        range: 'A1',
        majorDimension: 'ROWS',
        values,
      }),
    }
  );

  if (!updateResponse.ok) {
    const errText = await updateResponse.text();
    console.error('Error writing spreadsheet values:', errText);
    throw new Error(`Erreur d'écriture dans Google Sheets : ${updateResponse.statusText}`);
  }

  return {
    spreadsheetId,
    spreadsheetUrl,
  };
}
