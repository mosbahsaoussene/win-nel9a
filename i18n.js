const rows={
home:['الرئيسية','Accueil'],explore:['استكشف','Explorer'],fav:['المفضلة','Favoris'],
ask:['وين نلقى؟','Win nl9a ?'],sub:['لوّج على المحلات والخدمات في ولايتك','Trouvez commerces et services dans votre wilaya'],
ph:['وين نلقى واش راك تحوس؟','Que cherchez-vous ?'],go:['لوّج','Chercher'],
wilaya:['الولاية','Wilaya'],commune:['البلدية','Commune'],all:['الكل','Toutes'],
cats:['الفئات الشائعة','Catégories populaires'],feat:['إعلانات مميزة','À la une'],recent:['أضيفت مؤخرا','Ajouts récents'],
popular:['عمليات بحث شائعة','Recherches populaires'],history:['بحثت من قبل','Vos recherches'],clear:['امسح','Effacer'],
how:['كيفاش تخدم؟','Comment ça marche ?'],s1:['اكتب واش تحوس','Tapez ce que vous cherchez'],s2:['خيّر الولاية والبلدية','Choisissez la wilaya et la commune'],s3:['سجّل لي عجبك في المفضلة','Enregistrez vos favoris'],
demo:['كل المحلات المعروضة خيالية للتجربة، وليست موثّقة.','Tous les commerces affichés sont fictifs (démonstration) et non vérifiés.'],
results:['النتائج','Résultats'],newest:['الأحدث','Plus récents'],az:['أبجديا','A–Z'],sort:['الترتيب','Trier'],
none:['ما لقينا والو. بدّل كلمة البحث ولا الفلاتر.','Aucun résultat. Modifiez la recherche ou les filtres.'],reset:['امسح الفلاتر','Réinitialiser'],
nofav:['ما عندك حتى مفضلة. اضغط على ♡ في أي إعلان.','Aucun favori. Touchez ♡ sur une annonce.'],
details:['التفاصيل','Détails'],call:['اتصل','Appeler'],map:['الخريطة','Carte'],noc:['ما كاش رقم هاتف أو موقع.','Aucun téléphone ni localisation.'],
save:['زيد للمفضلة','Ajouter aux favoris'],unsave:['نحّي من المفضلة','Retirer des favoris'],saved:['تزادت للمفضلة','Ajouté aux favoris'],removed:['تنحّات من المفضلة','Retiré des favoris'],
from:['ابتداء من','À partir de'],cat:['الفئة','Catégorie'],loading:['استنى شوية…','Chargement…'],gone:['الإعلان غير موجود','Annonce introuvable'],back:['رجوع','Retour'],address:['العنوان','Adresse'],hours:['أوقات العمل','Horaires']}
export const t=lang=>k=>rows[k][lang==='fr'?1:0]
export const dzd=(n,lang)=>new Intl.NumberFormat(lang==='fr'?'fr-DZ':'ar-DZ',{style:'currency',currency:'DZD',maximumFractionDigits:0}).format(n)
