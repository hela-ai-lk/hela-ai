# HELA AI Hybrid Knowledge Engine v1.0

මෙය හෙළ AI සඳහා Always Hybrid Knowledge Engine එකේ ආරම්භක Backend package එකයි.

## මෙය කරන දේ

- සෑම ප්‍රශ්නයකටම Internal Firestore Knowledge සහ External Web Search දෙකම සොයයි.
- Firestore `knowledge_units` collection එකෙන් ප්‍රකාශිත දැනුම සොයයි.
- OpenAI Embeddings තිබේ නම් ඒවා භාවිතයෙන් සමාන අර්ථ ඇති දත්ත rank කරයි.
- Tavily Search API හරහා බාහිර මූලාශ්‍ර ලබාගනී.
- AI model එකට ලැබුණු සාක්ෂි මත පිළිතුර සකස් කිරීමට උපදෙස් දෙයි.
- Internal සහ External මූලාශ්‍ර වෙන්කර response එකේ ලබාදෙයි.
- එක් සෙවුම් මාර්ගයක් අසාර්ථක වුවහොත් අනෙක් මාර්ගය දිගටම ක්‍රියාත්මක වේ.

## අවශ්‍ය දේ

1. Firebase project එකක්.
2. Node.js 20.
3. Firebase CLI.
4. OpenAI API key.
5. Tavily API key.

API keys කිසිවිටෙක `index.html` හෝ frontend JavaScript තුළ දාන්න එපා.

## ස්ථාපනය

Project folder එකේ terminal එකක් විවෘත කර:

```bash
npm install -g firebase-tools
firebase login
firebase use --add
cd functions
npm install
cd ..
```

## API Keys ආරක්ෂිතව එක් කිරීම

```bash
firebase functions:secrets:set OPENAI_API_KEY
firebase functions:secrets:set TAVILY_API_KEY
```

ඉල්ලන විට අදාළ API key එක ඇතුළත් කරන්න.

## Deploy කිරීම

```bash
firebase deploy --only functions
```

Deploy වූ පසු Firebase CLI එක `askHelaAI` function URL එක ලබාදෙයි.

## Website එක සම්බන්ධ කිරීම

`frontend-connect.js` ගොනුව බලන්න. එහි `HELA_AI_FUNCTION_URL` සඳහා deploy වූ URL එක යොදන්න.

දැනට තිබෙන හෙළ AI HTML design එක වෙනස් කිරීමට අවශ්‍ය නැහැ. පැරණි demo `samples`, `reply()` සහ chat submit logic වෙනුවට API request එක සම්බන්ධ කළ යුතුයි.

## Firestore දත්ත එකතු කිරීම

Firestore හි `knowledge_units` collection එකක් සාදා document එකක් එක් කරන්න.

උදාහරණ fields:

- `title` (string)
- `content` (string)
- `subject` (string)
- `topic` (string)
- `period` (string)
- `keywords` (array of strings)
- `relatedTopics` (array of strings)
- `sourceTitle` (string)
- `sourceUrl` (string)
- `status` (string: `published`)
- `embedding` (optional array of numbers)

`sample-knowledge/anuradhapura-example.json` හි ආදර්ශ record එකක් ඇත. එය තහවුරු කළ මූලාශ්‍රයක් සමඟ සංශෝධනය කර පසුව පමණක් භාවිත කරන්න.

## වැදගත් සීමාවන් – v1.0

- මෙය ආරම්භක MVP එකකි; production-scale search cluster එකක් නොවේ.
- Internal search එක දැනට Firestore හි published documents 300ක් දක්වා කියවා application-side ranking කරයි. දත්ත විශාල වූ විට Firestore Vector Search හෝ වෙනම vector database එකකට මාරු කළ යුතුය.
- `embedding` field එක තිබේ නම් පමණක් semantic similarity score එක ගණනය වේ. දැනට embedding නොමැති records සඳහා keyword matching භාවිත වේ.
- External search result එකක් ලැබීමෙන් එය සත්‍ය බව තහවුරු නොවේ. AI එකට source conflicts සහ uncertainty පැහැදිලි කිරීමට උපදෙස් දී ඇත; වැදගත් ඓතිහාසික කරුණු මානව පරීක්ෂාවට ලක් කළ යුතුය.
- Tavily සහ OpenAI භාවිතයට ගාස්තු/usage limits අදාළ විය හැක.
- Deploy කිරීමට පෙර Firebase project billing, region availability, API quotas සහ security settings පරීක්ෂා කරන්න.
- Public production site එකකට Firebase App Check, authentication/rate limiting, abuse monitoring සහ stricter CORS configuration එකතු කරන්න.
- Firestore rules සියලුම direct client access අවහිර කරයි. Cloud Function Admin SDK හරහා දත්ත කියවයි.

## Request / Response

POST JSON:

```json
{
  "question": "අනුරාධපුර යුගයේ වාරි තාක්ෂණය ගැන කියන්න",
  "language": "si"
}
```

Response එකේ `answer`, `sources`, `retrieval` සහ `warnings` ලැබේ.
