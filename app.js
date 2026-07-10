// Portfolio Odoo Projects Database & Interactive Application Script
const PROJECTS_DATA = [
    {
        id: 1,
        title: "Intégration Odoo - Moodle LMS",
        category: "api",
        categoryLabel: "Intégration API",
        version: "v17",
        versionLabel: "Odoo 17 Enterprise",
        description: "Synchronisation bidirectionnelle automatique des inscriptions, cours, et notes entre la plateforme Moodle et l'ERP Odoo.",
        impact: "+90% Vitesse",
        impactLabel: "Gain opérationnel",
        tags: ["Python", "JSON-RPC", "Moodle API", "Sync Queue"],
        githubFolder: "projet_01_integration_odoo_moodle_lms",
        problem: "Une école d'ingénieurs gérait manuellement les inscriptions de 2000 étudiants sur Moodle puis générait les factures séparément dans Odoo, créant de nombreuses erreurs de facturation et des accès tardifs aux cours.",
        solution: "Développement d'un connecteur d'API Odoo écoutant les webhooks Moodle. Dès qu'un étudiant est inscrit ou complète un cours, Odoo met à jour sa fiche contact, crée la facture associée et génère des relances automatiques.",
        results: [
            "Inscriptions synchronisées en moins de 3 secondes",
            "Zéro erreur de facturation constatée sur 1500 inscriptions",
            "Génération automatisée des attestations de formation certifiantes"
        ],
        codeSnippet: `class MoodleConnector(models.AbstractModel):
    _name = 'moodle.connector'
    _description = 'Moodle API Connector'

    def sync_moodle_enrollment(self, student_id, course_id):
        student = self.env['res.partner'].browse(student_id)
        course = self.env['product.product'].search([('moodle_id', '=', course_id)], limit=1)
        if not course:
            raise ValidationError("Le cours Moodle n'existe pas dans Odoo.")
        
        sale_order = self.env['sale.order'].create({
            'partner_id': student.id,
            'order_line': [(0, 0, {
                'product_id': course.id,
                'product_uom_qty': 1.0,
            })]
        })
        sale_order.action_confirm()
        return sale_order.id`
    },
    {
        id: 2,
        title: "Routage d'AGV en Entrepôt IoT",
        category: "module",
        categoryLabel: "Module sur mesure",
        version: "v16",
        versionLabel: "Odoo 16 Enterprise",
        description: "Connexion d'Odoo Inventory à des robots logistiques AGV pour l'optimisation des parcours de picking en temps réel.",
        impact: "-40% Trajets",
        impactLabel: "Gain de temps picking",
        tags: ["Inventory", "IoT", "WebSockets", "Python Async"],
        githubFolder: "projet_02_routage_d_agv_en_entrepot_iot",
        problem: "Les préparateurs de commande dans un entrepôt de 15 000 m² passaient 60% de leur temps à marcher. Les robots de transport de bacs (AGV) n'étaient pas synchronisés avec les priorités de commandes d'Odoo.",
        solution: "Création d'un module d'ordonnancement connecté en WebSockets. Odoo calcule le meilleur chemin de picking (algorithme de Dijkstra) et distribue les ordres de transfert directement aux robots AGV les plus proches.",
        results: [
            "Réduction de 40% des pas effectués par les préparateurs",
            "Capacité de traitement des commandes passée de 400 à 750 par jour",
            "Mise à jour en temps réel des stocks de l'entrepôt lors du scannage"
        ],
        codeSnippet: `class StockPicking(models.Model):
    _inherit = 'stock.picking'

    def action_dispatch_to_agv(self):
        self.ensure_one()
        agv_system = self.env['iot.device'].search([('type', '=', 'agv_router')], limit=1)
        if agv_system:
            payload = {
                'picking_id': self.id,
                'locations': [{'source': line.location_id.name, 'dest': line.location_dest_id.name} for line in self.move_line_ids],
                'priority': self.priority
            }
            agv_system.send_websocket_payload(payload)
            self.write({'state': 'assigned'})`
    },
    {
        id: 3,
        title: "Connecteur Multi-Transporteurs Global",
        category: "api",
        categoryLabel: "Intégration API",
        version: "v17",
        versionLabel: "Odoo 17 Enterprise",
        description: "Intégration API unifiée avec DHL, FedEx, UPS et Colissimo pour le calcul de tarifs réels et l'impression d'étiquettes.",
        impact: "Zéro Saisie",
        impactLabel: "Processus automatique",
        tags: ["Shipping", "REST API", "XML", "PDF generation"],
        githubFolder: "projet_03_connecteur_multi_transporteurs_global",
        problem: "Une boutique e-commerce devait ressaisir manuellement l'adresse de chaque client sur les portails de 4 transporteurs différents pour éditer les étiquettes colis.",
        solution: "Développement d'un module de livraison abstrait unifiant les requêtes API SOAP/REST de chaque transporteur. Génération d'étiquettes PDF intégrée aux transferts d'entrepôt Odoo.",
        results: [
            "Génération d'étiquette de livraison en 1 seul clic dans Odoo",
            "Économie de 2h par jour pour l'équipe logistique",
            "Envoi automatique du lien de tracking par e-mail au client final"
        ],
        codeSnippet: `def _fedex_get_shipping_label(self, picking):
    connection = self._get_fedex_connection()
    request = connection.create_label_request()
    request.add_recipient(picking.partner_id)
    request.add_packages(picking.package_ids)
    response = request.send()
    
    if response.status == 'SUCCESS':
        label_pdf = response.get_pdf_binary()
        picking.message_post(
            body="Étiquette FedEx générée avec succès.",
            attachments=[('fedex_label.pdf', label_pdf)]
        )
    else:
        raise UserError("Erreur API FedEx : %s" % response.error_message)`
    },
    {
        id: 4,
        title: "Moteur de Facturation d'Abonnement",
        category: "accounting",
        categoryLabel: "Compta & Fiscalité",
        version: "v15-14",
        versionLabel: "Odoo 15 Enterprise",
        description: "Moteur de facturation récurrente personnalisé pour services SaaS complexes avec calculs de prorata temporis.",
        impact: "100% Automatique",
        impactLabel: "Facturation mensuelle",
        tags: ["Accounting", "Subscription", "Cron Job", "SQL Optimization"],
        githubFolder: "projet_04_moteur_de_facturation_d_abonnement",
        problem: "Un éditeur SaaS facturait ses clients selon un mix d'abonnements fixes et d'appels API variables (pay-as-you-go) nécessitant des calculs manuels complexes tous les mois.",
        solution: "Implémentation d'un moteur d'abonnements liant les compteurs d'usage externes à Odoo. Une tâche planifiée (cron) calcule automatiquement le prorata temporis et génère les factures et prélèvements SEPA.",
        results: [
            "Facturation de 800 clients exécutée en 4 minutes au lieu de 3 jours",
            "Réduction de 98% des contestations de factures grâce au rapport d'usage",
            "Intégration native des passerelles Stripe et GoCardless"
        ],
        codeSnippet: `def _generate_monthly_invoices(self):
    active_subs = self.search([('state', '=', 'active'), ('next_date', '<=', fields.Date.today())])
    for sub in active_subs:
        usage_charge = self._fetch_api_usage(sub.partner_id)
        invoice_lines = []
        invoice_lines.append((0, 0, {
            'product_id': sub.product_id.id,
            'price_unit': sub.price_unit,
        }))
        invoice_lines.append((0, 0, {
            'product_id': self.env.ref('saas.usage_product').id,
            'price_unit': 0.05,
            'quantity': usage_charge,
        }))
        invoice = self.env['account.move'].create({
            'move_type': 'out_invoice',
            'partner_id': sub.partner_id.id,
            'invoice_line_ids': invoice_lines
        })
        invoice.action_post()
        sub.write({'next_date': sub.next_date + relativedelta(months=1)})`
    },
    {
        id: 5,
        title: "Terminal POS Restaurant sur Tablette",
        category: "module",
        categoryLabel: "Module sur mesure",
        version: "v18",
        versionLabel: "Odoo 18 Enterprise",
        description: "Interface tactile hors-ligne optimisée pour la prise de commande aux tables par les serveurs.",
        impact: "-20% Attente",
        impactLabel: "Temps de service",
        tags: ["OWL", "Point of Sale", "JavaScript", "PWA"],
        githubFolder: "projet_05_terminal_pos_restaurant_sur_tablette",
        problem: "Les serveurs d'un grand restaurant devaient retourner à la caisse centrale pour saisir chaque commande de table, ralentissant la fluidité du service.",
        solution: "Conception d'une application POS ultra-légère en OWL (Odoo Web Library) fonctionnant en mode déconnecté (PWA) sur tablettes tactiles, avec routage automatique des plats vers les imprimantes de cuisine.",
        results: [
            "Prise de commande 3x plus rapide",
            "Synchronisation automatique avec Odoo POS dès reconnexion au Wi-Fi",
            "Rotation des tables améliorée de 20%"
        ],
        codeSnippet: `import { Component, useState } from "@odoo/owl";
export class RestaurantOrderPad extends Component {
    static template = "pos_restaurant.OrderPad";
    
    setup() {
        this.state = useState({
            activeTable: null,
            currentOrder: [],
        });
    }

    async sendToKitchen() {
        if (this.state.currentOrder.length === 0) return;
        await this.env.pos.sendOrderLinesToKitchen(
            this.state.activeTable,
            this.state.currentOrder
        );
        this.state.currentOrder = [];
        this.render();
    }
}`
    },
    {
        id: 6,
        title: "Facturation Électronique ZATCA KSA",
        category: "accounting",
        categoryLabel: "Compta & Fiscalité",
        version: "v16",
        versionLabel: "Odoo 16 Enterprise",
        description: "Mise en conformité fiscale complète pour l'Arabie Saoudite (ZATCA Phase 2) avec signature XML et QR codes cryptographiques.",
        impact: "100% Conforme",
        impactLabel: "Audit fiscal validé",
        tags: ["Accounting", "Localization", "Cryptography", "XML Signing"],
        githubFolder: "projet_06_facturation_electronique_zatca_ksa",
        problem: "La législation saoudienne exige des factures signées cryptographiquement avec clé privée et soumises en temps réel via API gouvernementale sous peine d'amendes lourdes.",
        solution: "Création d'un module de localisation étendant la comptabilité Odoo. Il génère les balises XML UBL 2.1 requises, signe le document avec l'algorithme ECDSA-SHA256, l'envoie à la sandbox gouvernementale et intègre le QR code de validation.",
        results: [
            "Zéro amende fiscale sur plus de 100 000 factures émises",
            "Validation API en temps réel en moins de 1.5 seconde",
            "Génération du QR code lisible par l'application officielle ZATCA"
        ],
        codeSnippet: `def _generate_zatca_xml(self, invoice):
    xml_content = self._render_ubl_template(invoice)
    private_key = self.company_id.zatca_private_key
    certificate = self.company_id.zatca_certificate
    
    signed_xml = self.cryptography_sign_xml(xml_content, private_key, certificate)
    hash_value = self.calculate_xml_hash(signed_xml)
    
    invoice.write({
        'zatca_xml_file': base64.b64encode(signed_xml.encode('utf-8')),
        'zatca_hash': hash_value,
        'zatca_status': 'ready'
    })`
    },
    {
        id: 7,
        title: "Planificateur Ordonnancement Gantt MRP",
        category: "module",
        categoryLabel: "Module sur mesure",
        version: "v17",
        versionLabel: "Odoo 17 Enterprise",
        description: "Vue Gantt drag-and-drop interactive pour la planification fine des capacités des centres de travail.",
        impact: "+25% Productivité",
        impactLabel: "Taux de charge machines",
        tags: ["MRP", "Gantt Chart", "OWL", "Drag & Drop"],
        githubFolder: "projet_07_planificateur_ordonnancement_gantt_mrp",
        problem: "Les responsables de production utilisaient des feuilles Excel géantes pour planifier l'utilisation des machines, provoquant des goulots d'étranglement réguliers.",
        solution: "Développement d'un composant de Gantt interactif en OWL connecté en temps réel aux ordres de travail (workorders) d'Odoo. Permet la réassignation des machines et des opérateurs par simple glisser-déposer.",
        results: [
            "Optimisation du taux de charge des machines de 25%",
            "Planification d'une semaine de production réduite de 4h à 10 minutes",
            "Alerte visuelle immédiate en cas de surcharge de capacité d'une machine"
        ],
        codeSnippet: `import { Component, xml } from "@odoo/owl";
export class MrpGanttRenderer extends Component {
    static template = xml\`
        <div class="mrp-gantt-chart">
            <t t-foreach="props.workCenters" t-as="wc" t-key="wc.id">
                <div class="gantt-row" t-on-drop="(ev) => this._onDropOrder(ev, wc.id)">
                    <span class="wc-name" t-esc="wc.name"/>
                </div>
            </t>
        </div>\`;
        
    _onDropOrder(ev, workCenterId) {
        const orderId = ev.dataTransfer.getData("text/plain");
        this.env.model.updateOrderCenter(orderId, workCenterId);
    }
}`
    },
    {
        id: 8,
        title: "Gestion Immobilière & Location",
        category: "module",
        categoryLabel: "Module sur mesure",
        version: "v15-14",
        versionLabel: "Odoo 15 Community",
        description: "Module sur mesure de gestion des baux immobiliers, relances automatiques et facturation automatique des loyers.",
        impact: "-80% Impayés",
        impactLabel: "Taux de retard",
        tags: ["Real Estate", "Custom Module", "Cron Jobs", "Mail Templates"],
        githubFolder: "projet_08_gestion_immobiliere_amp_location",
        problem: "Un gestionnaire de 400 appartements oubliait régulièrement d'appliquer les indexations de loyers et de réclamer les charges de copropriété.",
        solution: "Création d'un module de gestion immobilière dédié intégrant la fiche technique des lots, le calcul automatique d'indexation annuelle (IRL) et un système d'envoi automatique d'avis d'échéance par e-mail.",
        results: [
            "Gain de 3 jours de travail administratif par mois",
            "Indexation des loyers appliquée à 100% à la date anniversaire",
            "Baisse historique de 80% des retards de paiement grâce aux relances"
        ],
        codeSnippet: `class PropertyContract(models.Model):
    _name = 'property.contract'
    _description = 'Property Rental Contract'

    property_id = fields.Many2one('property.property', string='Propriété', required=True)
    tenant_id = fields.Many2one('res.partner', string='Locataire', required=True)
    rent_amount = fields.Float(string='Loyer de base')
    index_date = fields.Date(string='Date de prochaine indexation')

    def action_index_rent(self):
        for contract in self:
            index_value = self.env['property.index'].get_current_index()
            contract.rent_amount = contract.rent_amount * index_value
            contract.index_date = contract.index_date + relativedelta(years=1)`
    },
    {
        id: 9,
        title: "Intégration Stripe E-Commerce Premium",
        category: "api",
        categoryLabel: "Intégration API",
        version: "v17",
        versionLabel: "Odoo 17 Enterprise",
        description: "Mise en place de Stripe Payment Element avec gestion des abonnements, Apple Pay, Google Pay et 3D Secure v2.",
        impact: "+15% Conversion",
        impactLabel: "Panier d'achat",
        tags: ["Stripe API", "E-commerce", "JavaScript", "Security"],
        githubFolder: "projet_09_integration_stripe_e_commerce_premium",
        problem: "La passerelle de paiement standard d'Odoo redirigeait les utilisateurs vers une page externe peu rassurante, augmentant le taux d'abandon de panier.",
        solution: "Intégration directe de Stripe Payment Element dans le flux de checkout Odoo, gérant de manière asynchrone la validation de paiement sans rechargement de page.",
        results: [
            "Augmentation de 15% du taux de conversion e-commerce",
            "Support de 12 méthodes de paiement locales européennes",
            "Conformité PCI-DSS simplifiée (pas de transit des coordonnées bancaires)"
        ],
        codeSnippet: `odoo.define('ecommerce_stripe.payment_element', function (require) {
    "use strict";
    var publicWidget = require('web.public.widget');

    publicWidget.registry.StripeElement = publicWidget.Widget.extend({
        selector: '#stripe-payment-form',
        start: function () {
            this.stripe = Stripe(this.el.dataset.publishableKey);
            this.elements = this.stripe.elements({clientSecret: this.el.dataset.clientSecret});
            this.paymentElement = this.elements.create("payment");
            this.paymentElement.mount("#payment-element");
        }
    });
});`
    },
    {
        id: 10,
        title: "Calculateur de Commission de Vente",
        category: "accounting",
        categoryLabel: "Compta & Fiscalité",
        version: "v16",
        versionLabel: "Odoo 16 Enterprise",
        description: "Moteur de règles complexes calculant les commissions des commerciaux sur la base des marges réelles encaissées.",
        impact: "Zéro Litige",
        impactLabel: "Avec les commerciaux",
        tags: ["Sales", "Commissions", "HR", "Reporting"],
        githubFolder: "projet_10_calculateur_de_commission_de_vente",
        problem: "Les commissions des 30 commerciaux de l'entreprise étaient gérées sous Excel. Il y avaient en moyenne 15% de litiges mensuels à cause de règles de calcul complexes dépendantes des remises accordées.",
        solution: "Développement d'un module de commissionnement basé sur les écritures comptables lettrées. Odoo attribue la commission uniquement lorsque la facture est marquée comme payée, en déduisant les remises exceptionnelles.",
        results: [
            "Suppression totale des erreurs de calcul de commissions",
            "Transparence totale : les commerciaux consultent leurs commissions en direct sur leur portail Odoo",
            "Gain de temps de 2 jours par mois pour le service RH"
        ],
        codeSnippet: `class SaleOrder(models.Model):
    _inherit = 'sale.order'

    def _calculate_commissions(self):
        for order in self:
            if order.invoice_status == 'invoiced' and all(inv.payment_state == 'paid' for inv in order.invoice_ids):
                margin = order.margin
                salesperson = order.user_id
                commission_rate = salesperson.commission_rule_id.get_rate(margin, order.amount_total)
                
                self.env['sales.commission'].create({
                    'salesperson_id': salesperson.id,
                    'order_id': order.id,
                    'amount': order.amount_total * commission_rate,
                    'state': 'draft'
                })`
    },
    {
        id: 11,
        title: "Système de Gestion Clinique Hospitalière",
        category: "module",
        categoryLabel: "Module sur mesure",
        version: "v17",
        versionLabel: "Odoo 17 Community",
        description: "Dossier médical patient (EHR), planification des consultations de médecins et facturation des actes médicaux.",
        impact: "+35% Consultations",
        impactLabel: "Capacité d'accueil",
        tags: ["Healthcare", "OWL Calendar", "HIPAA Compliance", "Custom UI"],
        githubFolder: "projet_11_systeme_de_gestion_clinique_hospitaliere",
        problem: "Une clinique privée utilisait 3 logiciels différents pour les dossiers médicaux, la facturation et les agendas des médecins, entraînant des pertes d'informations et des retards.",
        solution: "Création d'une suite médicale complète sous Odoo. Les médecins saisissent les ordonnances via un widget réactif OWL, qui envoie automatiquement les prescriptions à la pharmacie de la clinique et génère l'acte en facturation.",
        results: [
            "Dossier patient accessible en 1 clic par tous les services autorisés",
            "Réduction de 30 minutes de temps d'attente moyen pour les patients",
            "Intégration d'un module d'imagerie médicale (liaison PACS/DICOM)"
        ],
        codeSnippet: `class MedicalConsultation(models.Model):
    _name = 'medical.consultation'
    _description = 'Patient Medical Consultation'

    patient_id = fields.Many2one('res.partner', string='Patient', required=True, domain=[('is_patient', '=', True)])
    doctor_id = fields.Many2one('hr.employee', string='Médecin', required=True)
    prescription_ids = fields.One2many('medical.prescription', 'consultation_id', string='Prescriptions')

    def action_complete_consultation(self):
        self.ensure_one()
        invoice_lines = []
        for pres in self.prescription_ids:
            invoice_lines.append((0, 0, {
                'product_id': pres.medicine_id.product_variant_id.id,
                'quantity': pres.qty
            }))
        self.env['account.move'].create({
            'move_type': 'out_invoice',
            'partner_id': self.patient_id.id,
            'invoice_line_ids': invoice_lines
        })`
    },
    {
        id: 12,
        title: "Moteur de Recherche Elasticsearch E-Commerce",
        category: "sys",
        categoryLabel: "Performance & DevOps",
        version: "v16",
        versionLabel: "Odoo 16 Enterprise",
        description: "Remplacement de la recherche PostgreSQL par Elasticsearch pour un catalogue e-commerce de 250 000 produits.",
        impact: "0.05s Recherche",
        impactLabel: "Temps de réponse",
        tags: ["Elasticsearch", "E-commerce", "Performance", "Query Optimization"],
        githubFolder: "projet_12_moteur_de_recherche_elasticsearch_e_commerce",
        problem: "La recherche native d'Odoo prenait plus de 8 secondes sur le site e-commerce en raison du grand nombre d'articles et d'attributs de variantes.",
        solution: "Mise en place d'un index Elasticsearch externe synchronisé en temps réel avec les écritures du modèle `product.template` via l'ORM Odoo.",
        results: [
            "Temps de recherche divisé par 160 (passé de 8s à 50ms)",
            "Mise en place de la recherche à facettes et de l'auto-correction (Did you mean?)",
            "Taux de rebond sur la page de recherche e-commerce diminué de 45%"
        ],
        codeSnippet: `class ProductTemplate(models.Model):
    _inherit = 'product.template'

    def write(self, vals):
        res = super(ProductTemplate, self).write(vals)
        self.env['elasticsearch.sync.queue'].queue_index_job(self.ids)
        return res

    def search_in_elasticsearch(self, search_term):
        es_client = self.env['elasticsearch.client'].get_instance()
        query = {
            "query": {
                "multi_match": {
                    "query": search_term,
                    "fields": ["name^3", "description"]
                }
            }
        }
        response = es_client.search(index="odoo_products", body=query)
        product_ids = [hit['_id'] for hit in response['hits']['hits']]
        return self.browse(product_ids)`
    },
    {
        id: 13,
        title: "Planificateur de Maintenance d'Actifs IoT",
        category: "module",
        categoryLabel: "Module sur mesure",
        version: "v15-14",
        versionLabel: "Odoo 15 Enterprise",
        description: "Gestion prévisionnelle de maintenance d'équipements industriels basée sur les heures de fonctionnement réelles issues de capteurs IoT.",
        impact: "-30% Pannes",
        impactLabel: "Arrêt de production",
        tags: ["Maintenance", "IoT Box", "Python", "Predictive maintenance"],
        githubFolder: "projet_13_planificateur_de_maintenance_d_actifs_iot",
        problem: "Les pannes soudaines de machines d'assemblage causaient des pertes financières majeures. La maintenance était planifiée de manière calendaire et non sur l'usure réelle.",
        solution: "Raccordement de boîtiers IoT Odoo aux automates des machines pour compter les cycles de fonctionnement réels. Odoo génère automatiquement un ordre de maintenance préventive dès qu'un capteur dépasse son seuil limite.",
        results: [
            "Baisse de 30% des pannes critiques sur les lignes de production",
            "Économie importante sur les pièces détachées stockées inutilement",
            "Calcul automatisé des indicateurs MTBF et MTTR"
        ],
        codeSnippet: `class MaintenanceEquipment(models.Model):
    _inherit = 'maintenance.equipment'

    current_cycles = fields.Integer(string='Cycles Actuels')
    cycle_threshold = fields.Integer(string='Seuil Alerte Cycles', default=10000)

    def register_iot_cycles(self, increment):
        for rec in self:
            rec.current_cycles += increment
            if rec.current_cycles >= rec.cycle_threshold:
                self.env['maintenance.request'].create({
                    'name': 'Maintenance Préventive de Seuil pour %s' % rec.name,
                    'equipment_id': rec.id,
                    'maintenance_type': 'preventive',
                })
                rec.current_cycles = 0`
    },
    {
        id: 14,
        title: "Portail Candidat RH Interactif",
        category: "portal",
        categoryLabel: "Web & E-commerce",
        version: "v17",
        versionLabel: "Odoo 17 Community",
        description: "Développement d'un portail moderne pour le suivi des candidatures de recrutement et le dépôt de pièces justificatives.",
        impact: "+50% Candidatures",
        impactLabel: "Volume reçu",
        tags: ["Recruitment", "Portal", "Bootstrap", "Python Controllers"],
        githubFolder: "projet_14_portail_candidat_rh_interactif",
        problem: "Le processus de recrutement manquait d'interactivité. Les candidats devaient envoyer leurs pièces justificatives par e-mail au fil de l'eau, saturant les boîtes de réception des RH.",
        solution: "Création d'un espace sécurisé 'Portail Candidat' dans Odoo Website. Les candidats y voient le statut de leur candidature en direct (entretien, test, offre) et y téléchargent leurs documents directement reliés au document management d'Odoo.",
        results: [
            "Centralisation de 100% des documents candidats dans Odoo RH",
            "Réduction de 50% du temps de traitement administratif d'une candidature",
            "Amélioration significative de la marque employeur auprès des talents tech"
        ],
        codeSnippet: `class RecruitmentPortal(http.Controller):
    @http.route(['/my/applications'], type='http', auth='user', website=True)
    def portal_my_applications(self, **kw):
        partner = request.env.user.partner_id
        applicants = request.env['hr.applicant'].search([('partner_id', '=', partner.id)])
        return request.render("website_hr_recruitment.portal_my_applications", {
            'applicants': applicants
        })`
    },
    {
        id: 15,
        title: "Connecteur Shopify Bi-Directionnel",
        category: "api",
        categoryLabel: "Intégration API",
        version: "v17",
        versionLabel: "Odoo 17 Enterprise",
        description: "Synchronisation en temps réel bidirectionnelle des stocks, des prix et des commandes entre Shopify et Odoo ERP.",
        impact: "0 Erreur Stock",
        impactLabel: "Vente hors stock évitée",
        tags: ["Shopify API", "Webhooks", "JSON", "Inventory Sync"],
        githubFolder: "projet_15_connecteur_shopify_bi_directionnel",
        problem: "Un marchand e-commerce vendant sur Shopify vendait régulièrement des articles hors stock car les ventes physiques en magasin n'étaient synchronisées dans Shopify qu'une fois par jour.",
        solution: "Développement d'un connecteur asynchrone utilisant l'API REST de Shopify et des webhooks pour notifier instantanément Odoo lors d'une commande en ligne, et vice-versa pour les mouvements de stock physiques.",
        results: [
            "Élimination totale des ruptures de stock non détectées lors des ventes",
            "Mise à jour automatique des prix de vente Shopify en direct depuis Odoo",
            "Gestion unifiée des retours et des remboursements clients"
        ],
        codeSnippet: `class ShopifyConnector(models.AbstractModel):
    _name = 'shopify.connector'

    def sync_inventory_to_shopify(self, product):
        qty_available = product.qty_available
        shopify_inventory_id = product.shopify_inventory_item_id
        
        url = "https://%s.myshopify.com/admin/api/2023-10/inventory_levels/set.json" % self.get_shopify_shop()
        headers = {"X-Shopify-Access-Token": self.get_shopify_token()}
        payload = {
            "location_id": self.get_shopify_location(),
            "inventory_item_id": shopify_inventory_id,
            "available": int(qty_available)
        }
        requests.post(url, json=payload, headers=headers)`
    },
    {
        id: 16,
        title: "Éditeur Visuel de Rapports QWeb",
        category: "bi",
        categoryLabel: "BI & QWeb",
        version: "v16",
        versionLabel: "Odoo 16 Enterprise",
        description: "Éditeur WYSIWYG permettant de modifier visuellement les layouts de factures et bons de livraison PDF sans requérir de code XML.",
        impact: "+70% Autonomie",
        impactLabel: "Équipes administratives",
        tags: ["XML Parser", "JS WYSIWYG", "QWeb", "Report Customizer"],
        githubFolder: "projet_16_editeur_visuel_de_rapports_qweb",
        problem: "La moindre modification de mise en page sur une facture PDF (changement de couleur, ajout d'un champ) nécessitait l'intervention d'un développeur pour modifier les templates XML QWeb.",
        solution: "Développement d'un éditeur visuel drag-and-drop en JavaScript. Les administrateurs modifient visuellement les blocs et le module convertit ces actions en héritages de vues XML Odoo valides en arrière-plan.",
        results: [
            "Les équipes comptables modifient l'en-tête et le pied de page en autonomie",
            "Réduction de 90% des demandes de support liées aux layouts de rapports",
            "Sauvegarde et historisation des versions de designs de factures"
        ],
        codeSnippet: `class IrActionsReport(models.Model):
    _inherit = 'ir.actions.report'

    def save_wysiwyg_customization(self, view_id, arch_html):
        view = self.env['ir.ui.view'].browse(view_id)
        xml_arch = self._convert_html_to_xml_inheritance(arch_html, view.xml_id)
        
        self.env['ir.ui.view'].create({
            'name': 'Customized Report View',
            'inherit_id': view.id,
            'mode': 'primary',
            'arch': xml_arch
        })`
    },
    {
        id: 17,
        title: "Anonymiseur de Base de Données RGPD",
        category: "sys",
        categoryLabel: "Performance & DevOps",
        version: "v15-14",
        versionLabel: "Odoo 15 Enterprise",
        description: "Script de nettoyage et d'anonymisation automatisé des données nominatives pour la création d'environnements de staging conformes.",
        impact: "100% Conforme",
        impactLabel: "RGPD Staging",
        tags: ["GDPR", "PostgreSQL", "Data Scrubbing", "Security"],
        githubFolder: "projet_17_anonymiseur_de_base_de_donnees_rgpd",
        problem: "Pour débugger en staging, les développeurs utilisaient des sauvegardes réelles de la production, exposant des données sensibles de clients (téléphones, e-mails, adresses) en violation du RGPD.",
        solution: "Développement d'un script d'anonymisation PostgreSQL très performant (Data Scrubbing). Il remplace toutes les données personnelles par des données factices (via des bibliothèques de génération de données) lors des restaurations.",
        results: [
            "Base de données de staging 100% conforme au RGPD et sécurisée",
            "Anonymisation de 100 Go de données de production en moins de 10 minutes",
            "Conservation de la cohérence fonctionnelle des données pour le débuggage"
        ],
        codeSnippet: `def anonymize_database(self):
    queries = [
        "UPDATE res_partner SET name = 'Client ' || id, email = 'client_' || id || '@staging-example.com' WHERE is_company = False;",
        "UPDATE res_partner SET phone = '+3310000000' || (id % 100) WHERE phone IS NOT NULL;",
        "UPDATE hr_employee SET private_email = 'employee_' || id || '@staging-example.com', identification_id = 'FR-ID-' || id;"
    ]
    for query in queries:
        self.env.cr.execute(query)
    self.env.cr.commit()`
    },
    {
        id: 18,
        title: "Connecteur OData PowerBI - Odoo",
        category: "bi",
        categoryLabel: "BI & QWeb",
        version: "v17",
        versionLabel: "Odoo 17 Enterprise",
        description: "Création d'endpoints OData sécurisés pour l'actualisation en temps réel des rapports financiers PowerBI.",
        impact: "1 Clic Sync",
        impactLabel: "Tableaux financiers rafraîchis",
        tags: ["PowerBI", "OData API", "Business Intelligence", "Web Controllers"],
        githubFolder: "projet_19_connecteur_odata_powerbi_odoo",
        problem: "Le directeur financier devait exporter manuellement des fichiers Excel géants d'Odoo tous les matins pour alimenter ses rapports d'analyse PowerBI.",
        solution: "Implémentation d'un contrôleur web OData dans Odoo. Il expose les flux de données financières (lignes de facturation, comptabilité) de manière paginée et optimisée, permettant à PowerBI d'interroger directement la base de données de manière sécurisée.",
        results: [
            "Tableaux de bord de direction mis à jour en direct en 1 clic",
            "Aucun impact sur les performances du serveur applicatif d'Odoo (requêtes optimisées)",
            "Génération d'analyses prédictives de trésorerie fiables"
        ],
        codeSnippet: `class ODataApiController(http.Controller):
    @http.route('/odata/v1/account_moves', type='json', auth='api_key', methods=['GET'])
    def get_account_moves_odata(self, **kwargs):
        domain = [('parent_state', '=', 'posted')]
        moves = request.env['account.move.line'].search_read(
            domain, 
            ['id', 'date', 'account_id', 'debit', 'credit', 'balance', 'partner_id'],
            limit=5000
        )
        return {
            "@odata.context": request.httprequest.url_root + "odata/v1/$metadata#account_moves",
            "value": moves
        }`
    },
    {
        id: 19,
        title: "Déploiement Odoo Kubernetes Haute Disponibilité",
        category: "sys",
        categoryLabel: "Performance & DevOps",
        version: "v17",
        versionLabel: "Odoo 17 Enterprise",
        description: "Architecture stateless sur Kubernetes (AKS/EKS) avec base PostgreSQL distribuée et cache de sessions Redis.",
        impact: "99.99% Uptime",
        impactLabel: "Haute Disponibilité",
        tags: ["Kubernetes", "Docker", "Redis", "PostgreSQL Clustering"],
        githubFolder: "projet_31_deploiement_odoo_kubernetes_haute_disponibilite",
        problem: "Une plateforme Odoo e-commerce subissait régulièrement des interruptions lors de fortes charges de trafic. Le serveur Odoo unique (monolithique) était un point de défaillance unique.",
        solution: "Refactoring d'Odoo en mode stateless (sans état local) avec des conteneurs Docker exécutés sur Kubernetes. Les sessions utilisateurs sont stockées sur Redis, et les fichiers statiques sur un stockage partagé S3. Base PostgreSQL configurée avec réplication maître-esclave.",
        results: [
            "Tolérance totale aux pannes (les conteneurs se recréent automatiquement)",
            "Support de 10 000 utilisateurs simultanés sans ralentissement",
            "Déploiement de mises à jour de code en continu sans aucune coupure pour l'utilisateur"
        ],
        codeSnippet: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: odoo-stateless-deployment
spec:
  replicas: 4
  selector:
    matchLabels:
      app: odoo
  template:
    metadata:
      labels:
        app: odoo
    spec:
      containers:
      - name: odoo-app
        image: custom-odoo:17.0
        env:
        - name: REDIS_SESSION_HOST
          value: "redis-session-service"
        - name: HOST
          value: "pg-pool-service"`
    },
    {
        id: 20,
        title: "Gestion des Missions RH (Personnel Mission GPT)",
        category: "module",
        categoryLabel: "Module sur mesure",
        version: "v17",
        versionLabel: "Odoo 17 Enterprise",
        description: "Module avancé de gestion logistique et de validation des déplacements et ordres de mission RH avec gestion du carburant.",
        impact: "Zéro Papier",
        impactLabel: "Processus RH optimisé",
        tags: ["HR", "Validation Workflow", "Fleet Integration", "QWeb PDF"],
        githubFolder: "projet-gestion_mission",
        problem: "La gestion des déplacements des techniciens de maintenance s'effectuait par formulaires papier, entraînant des retards dans l'attribution des véhicules, le calcul des indemnités journalières et la signature des ordres de mission.",
        solution: "Création d'un module RH complet liant les demandes de déplacement au module Odoo Fleet. Intègre un workflow de validation hiérarchique, un suivi des assurances voyage, un contrôle des cartes de carburant et la génération automatique d'ordres de mission officiels en PDF QWeb.",
        results: [
            "Processus de validation descendu de 5 jours à moins de 2 heures",
            "Élimination totale des erreurs de remboursement de frais et de réservations de voitures",
            "Intégration d'un journal complet traçant l'historique de validation"
        ],
        codeSnippet: `class Mission(models.Model):
    _name = 'mission'
    _description = 'Personnel Mission'
    _inherit = ['mail.thread', 'mail.activity.mixin']

    name = fields.Char(string='Reference', required=True, readonly=True, default=lambda self: self.env['ir.sequence'].next_by_code('mission.sequence'))
    employee_id = fields.Many2one('hr.employee', string='Chef de mission', required=True)
    date_start = fields.Date(string='Date de départ', required=True)
    date_end = fields.Date(string='Date de retour', required=True)
    state = fields.Selection([
        ('draft', 'Brouillon'),
        ('waiting_validation', 'En attente'),
        ('confirmed', 'Confirmée'),
        ('done', 'Terminée')
    ], string='Statut', default='draft', tracking=True)

    def action_confirm_mission(self):
        self.ensure_one()
        self.state = 'confirmed'
        self.env['mission.validation.line'].create({
            'mission_id': self.id,
            'user_id': self.env.uid,
            'action': 'approved',
            'reason': 'Mission validée et confirmée'
        })`
    }
];

// App logic for rendering, filtering, searching and modal detail view
document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById("projects-grid");
    const countBadge = document.getElementById("project-count");
    const searchInput = document.getElementById("project-search");
    const catFilters = document.getElementById("category-filters");
    const verFilters = document.getElementById("version-filters");
    const emptyState = document.getElementById("empty-state");
    const resetBtn = document.getElementById("reset-filters");

    // Modal elements
    const modal = document.getElementById("project-modal");
    const modalClose = document.getElementById("modal-close");
    const modalBody = document.getElementById("modal-body-content");

    let activeCategory = "all";
    let activeVersion = "all";
    let searchQuery = "";

    // 1. Initial Render
    renderProjects();

    // 2. Event Listeners
    searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        renderProjects();
    });

    catFilters.addEventListener("click", (e) => {
        if (e.target.classList.contains("filter-btn")) {
            catFilters.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
            e.target.classList.add("active");
            
            activeCategory = e.target.dataset.category;
            renderProjects();
        }
    });

    verFilters.addEventListener("click", (e) => {
        if (e.target.classList.contains("filter-btn")) {
            verFilters.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
            e.target.classList.add("active");
            
            activeVersion = e.target.dataset.version;
            renderProjects();
        }
    });

    resetBtn.addEventListener("click", () => {
        searchInput.value = "";
        searchQuery = "";
        activeCategory = "all";
        activeVersion = "all";
        
        catFilters.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
        catFilters.querySelector('[data-category="all"]').classList.add("active");
        
        verFilters.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
        verFilters.querySelector('[data-version="all"]').classList.add("active");
        
        renderProjects();
    });

    modalClose.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });
    
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("show")) {
            closeModal();
        }
    });

    // 3. Render function
    function renderProjects() {
        const filtered = PROJECTS_DATA.filter(proj => {
            const matchesCategory = activeCategory === "all" || proj.category === activeCategory;
            
            let matchesVersion = false;
            if (activeVersion === "all") {
                matchesVersion = true;
            } else if (activeVersion === "v15-14") {
                matchesVersion = proj.version === "v15-14" || proj.version === "v15" || proj.version === "v14";
            } else {
                matchesVersion = proj.version === activeVersion;
            }
            
            const searchStr = `${proj.title} ${proj.description} ${proj.tags.join(" ")} ${proj.versionLabel} ${proj.categoryLabel}`.toLowerCase();
            const matchesSearch = searchStr.includes(searchQuery);

            return matchesCategory && matchesVersion && matchesSearch;
        });

        countBadge.textContent = filtered.length;
        grid.innerHTML = "";

        if (filtered.length === 0) {
            emptyState.style.display = "block";
            grid.style.display = "none";
        } else {
            emptyState.style.display = "none";
            grid.style.display = "grid";

            filtered.forEach(proj => {
                const card = document.createElement("div");
                card.className = "project-card";
                card.innerHTML = `
                    <div class="card-glow"></div>
                    <div class="card-meta">
                        <span class="card-version">${proj.versionLabel}</span>
                        <span class="card-category">${proj.categoryLabel}</span>
                    </div>
                    <h3 class="card-title">${proj.title}</h3>
                    <p class="card-desc">${proj.description}</p>
                    <div class="card-tags">
                        ${proj.tags.map(tag => `<span class="tag">${tag}</span>`).join("")}
                    </div>
                    <div class="card-footer">
                        <div class="card-impact">
                            <span class="impact-num">${proj.impact}</span>
                            <span class="impact-lbl">${proj.impactLabel}</span>
                        </div>
                        <button class="btn-card-detail" data-id="${proj.id}">Détails & Code →</button>
                    </div>
                `;
                grid.appendChild(card);
            });

            grid.querySelectorAll(".btn-card-detail").forEach(btn => {
                btn.addEventListener("click", (e) => {
                    const id = parseInt(e.target.dataset.id);
                    openProjectModal(id);
                });
            });
        }
    }

    // 4. Modal functions
    function openProjectModal(id) {
        const proj = PROJECTS_DATA.find(p => p.id === id);
        if (!proj) return;

        const escapedCode = proj.codeSnippet
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");

        modalBody.innerHTML = `
            <div class="modal-meta-top">
                <span class="modal-badge-version">${proj.versionLabel}</span>
                <span class="modal-badge-cat">${proj.categoryLabel}</span>
            </div>
            <h2 class="modal-project-title">${proj.title}</h2>
            <p class="modal-impact-banner">🎯 <strong>Impact clé :</strong> ${proj.impact} (${proj.impactLabel})</p>
            
            <a href="https://github.com/davidzoro9/portfolio_odoo/tree/main/${proj.githubFolder}" target="_blank" class="btn btn-primary modal-github-btn" style="margin-bottom: 24px; display: inline-flex; align-items: center; gap: 8px; text-decoration: none; font-size: 0.9rem;">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" style="display:inline-block; vertical-align:middle;"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
                Voir le code source complet sur GitHub
            </a>

            <div class="modal-grid-content">
                <div class="modal-text-section">
                    <h4>Le Problème</h4>
                    <p>${proj.problem}</p>
                    
                    <h4>La Solution Technique</h4>
                    <p>${proj.solution}</p>
                    
                    <h4>Résultats clés obtenus</h4>
                    <ul class="modal-results-list">
                        ${proj.results.map(r => `<li><svg class="check-icon" viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="3" fill="none"><polyline points="20 6 9 17 4 12"/></svg> ${r}</li>`).join("")}
                    </ul>
                </div>
                
                <div class="modal-code-section">
                    <h4>Snippet de Code (Implémentation)</h4>
                    <pre><code class="language-python">${escapedCode}</code></pre>
                    <div class="code-badge">Python / JavaScript / XML</div>
                </div>
            </div>
        `;

        modal.classList.add("show");
        document.body.style.overflow = "hidden";
        modal.setAttribute("aria-hidden", "false");
    }

    function closeModal() {
        modal.classList.remove("show");
        document.body.style.overflow = "";
        modal.setAttribute("aria-hidden", "true");
    }

    const configBtn = document.getElementById("prefill-contact-config");
    if (configBtn) {
        configBtn.addEventListener("click", () => {
            const modules = Array.from(document.querySelectorAll('.module-selector-grid input[type="checkbox"]:checked')).map(c => c.value);
            const features = Array.from(document.querySelectorAll('.custom-features-list input[type="checkbox"]:checked')).map(c => c.value);
            
            const subject = document.getElementById("form-subject");
            const message = document.getElementById("form-message");
            
            if (subject && message) {
                subject.value = `Projet Odoo Custom - ${modules.join(" + ")}`;
                message.value = `Bonjour,\n\nJe souhaiterais échanger sur la mise en place d'une architecture Odoo comprenant les modules suivants :\n- Applications : ${modules.join(", ")}\n- Services sur mesure souhaités : ${features.join(", ")}\n\nMerci de me recontacter pour discuter des spécifications techniques de ce projet.`;
                
                document.getElementById("contact").scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    const contactForm = document.getElementById("contact-form");
    const successMsg = document.getElementById("form-success-msg");

    if (contactForm && successMsg) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const submitBtn = document.getElementById("form-submit-btn");
            submitBtn.textContent = "Envoi en cours...";
            submitBtn.disabled = true;

            setTimeout(() => {
                contactForm.style.display = "none";
                successMsg.style.display = "flex";
                submitBtn.textContent = "Envoyer ma demande";
                submitBtn.disabled = false;
            }, 1000);
        });
    }

    const coreCheckboxes = document.querySelectorAll('.module-selector-grid input[type="checkbox"]');
    const customCheckboxes = document.querySelectorAll('.custom-features-list input[type="checkbox"]');
    
    const uiLayer = document.getElementById("bp-ui-layer");
    const appLayer = document.getElementById("bp-app-layer");
    const dbLayer = document.getElementById("bp-db-layer");
    
    const countModulesSpan = document.getElementById("est-modules-count");
    const timeSpan = document.getElementById("est-time");
    const complexitySpan = document.getElementById("est-complexity");
    const priceSpan = document.getElementById("est-price");

    [...coreCheckboxes, ...customCheckboxes].forEach(cb => {
        cb.addEventListener("change", updateConfiguratorSummary);
    });

    updateConfiguratorSummary();

    function updateConfiguratorSummary() {
        let totalDays = 0;
        let totalPriceMultiplier = 0;
        let selectedModules = [];
        let selectedServices = [];

        coreCheckboxes.forEach(cb => {
            if (cb.checked) {
                totalDays += parseInt(cb.dataset.time);
                totalPriceMultiplier += parseInt(cb.dataset.price);
                selectedModules.push(cb.value);
            }
        });

        customCheckboxes.forEach(cb => {
            if (cb.checked) {
                totalDays += parseInt(cb.dataset.time);
                totalPriceMultiplier += parseInt(cb.dataset.price);
                selectedServices.push(cb.value);
            }
        });

        renderBlueprintGraphic(selectedModules, selectedServices);

        let complexityText = "Simple (Configuration standard)";
        if (totalDays > 12 && totalDays <= 25) {
            complexityText = "Moyenne (Modules sur mesure)";
        } else if (totalDays > 25) {
            complexityText = "Élevée (Architecture distribuée & API)";
        }

        countModulesSpan.textContent = selectedModules.length + selectedServices.length;
        timeSpan.textContent = `${totalDays} jours`;
        complexitySpan.textContent = complexityText;
        
        const rawPrice = totalPriceMultiplier * 350;
        priceSpan.textContent = `${rawPrice.toLocaleString("fr-FR")} €`;
    }

    function renderBlueprintGraphic(modules, services) {
        let uiHtml = '<span class="bp-box">Odoo Backend UI</span>';
        if (modules.includes("Ecommerce")) {
            uiHtml += '<span class="bp-box accent-cyan">E-Commerce Web Portal</span>';
        }
        if (services.includes("OWL-Widget")) {
            uiHtml += '<span class="bp-box accent-cyan">OWL Interactive Components</span>';
        }
        uiLayer.innerHTML = uiHtml;

        let appHtml = '<span class="bp-box">Sales & CRM</span>';
        if (modules.includes("Facturation")) appHtml += '<span class="bp-box">Accounting & Invoicing</span>';
        if (modules.includes("Inventory")) appHtml += '<span class="bp-box">Inventory Management</span>';
        if (modules.includes("MRP")) appHtml += '<span class="bp-box">Production (MRP)</span>';
        if (modules.includes("HR")) appHtml += '<span class="bp-box">Human Resources Core</span>';
        if (services.includes("API")) appHtml += '<span class="bp-box accent-green">Custom REST Controllers</span>';
        appLayer.innerHTML = appHtml;

        let dbHtml = '<span class="bp-box">PostgreSQL Database</span>';
        if (services.includes("K8s-Deploy")) {
            dbHtml += '<span class="bp-box accent-cyan">Redis Session Cache</span>';
            dbHtml += '<span class="bp-box accent-cyan">AWS S3 File Storage</span>';
        }
        dbLayer.innerHTML = dbHtml;
    }
});
