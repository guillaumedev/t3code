# Atelier Code

Fork personnel non officiel de [T3 Code](https://github.com/pingdotgg/t3code), sans affiliation avec T3 Tools. Licence [MIT](LICENSE). La branche [custom](../../tree/custom) contient les changements basés sur la version stable 0.1.16. La branche main pilote les compilations. Les workflows de déploiement hérités sont archivés dans .github/upstream-workflows.

## Onglets de projets

Activer Settings → Labs → Boring sidebar (group by project). Dans Tous, faire glisser le titre d’un projet sur Pro, Perso ou Sans groupe. Cliquer sur un onglet pour afficher les projets correspondants. Le classement et le dernier onglet sélectionné restent enregistrés sur cet appareil.

Le bouton ＋ crée un onglet. Sélectionner un onglet personnalisé puis ouvrir ••• pour le renommer, le déplacer ou le supprimer. La suppression remet les projets dans Sans groupe. Ce classement ne modifie ni les répertoires ni les droits d’accès.

## Utilisation sur Mac

Pour garder les serveurs et les sessions de l’application officielle, décompresser Atelier-UI de la même version puis choisir View → Use Custom Frontend… et sélectionner le dossier contenant index.html. Vérifier la provenance du code avant de lui accorder les permissions du client. View → Restore Bundled Frontend rétablit l’interface d’origine. Les groupes ne sont pas synchronisés avec le téléphone.

L’application autonome Apple Silicon utilise ~/.atelier-code et un profil Electron séparé. La signature est locale, sans notarisation. Aucune mise à jour automatique de l’application par le canal officiel. Aucune donnée personnelle n’est embarquée.

## Maintenance

Activer GitHub Actions dans le fork et lancer Atelier Code une première fois. Chaque jour à 05 h 19 UTC le workflow vérifie la dernière stable officielle. Il applique les changements de custom par rapport à v0.1.16 dans une copie temporaire, exécute les tests et construit les deux archives. La branche custom reste intacte. Les builds personnels sont conservés dans les brouillons de Releases avec SHA256SUMS, le commit amont et le correctif. Ils ne sont pas publiés publiquement. Installer manuellement la version souhaitée après vérification. Pour reconstruire une version, lancer Run workflow sur main.

En cas de conflit, la compilation échoue avant la création du brouillon. Examiner les logs Actions puis adapter le correctif et relancer. Le workflow prend les changements dans apps/web/src/components, les nouvelles traductions, apps/desktop, scripts et assets. En cas de changement de version de base, mettre à jour le tag et le calcul du correctif ensemble.
