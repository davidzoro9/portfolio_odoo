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
        problem: "Une école d'ingénieurs gérait manuellement les inscriptions de 2000 étudiants sur Moodle puis générait les factures séparément dans Odoo, créant de nombreuses erreurs de facturation et des accès tardifs aux cours.",
        solution: "Développement d'un connecteur d'API Odoo écoutant les webhooks Moodle. Dès qu'un étudiant est inscrit ou complète un module de cours, Odoo met à jour sa fiche contact, crée la facture associée et génère des relances automatiques.",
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
            raise ValidationError("Le cours Moodle n'existe pas dans le catalogue Odoo.")
        
        # Création de la commande client automatique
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
        problem: "Les préparateurs de commande dans un entrepôt de 15 000 m² passaient 60% de leur temps à marcher. Les robots de transport de bacs (AGV) n'étaient pas synchronisés avec les priorités de commandes d'Odoo.",
        solution: "Création d'un module d'ordonnancement connecté en WebSockets. Odoo calcule le meilleur chemin de picking (algorithme de Dijkstra) et distribue les ordres de transfert directement aux robots AGV les plus proches.",
        results: [
            "Réduction de 40% des pas effectués par les opérateurs",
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
        # Ligne de base
        invoice_lines.append((0, 0, {
            'product_id': sub.product_id.id,
            'price_unit': sub.price_unit,
        }))
        # Ligne d'usage variable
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
        problem: "Les responsables de production utilisaient des feuilles Excel géantes pour planifier l'utilisation des machines, provoquant des goulots d'étranglement réguliers.",
        solution: "Développement d'un composant de Gantt interactif en OWL connecté en temps réel aux ordres de travail (workorders) d'Odoo. Permet la réassignation des machines et des opérateurs par simple glisser-déposer.",
        results: [
            "Optimisation du taux de charge des machines de 25%",
            "Planification d'une semaine de production réduite de 4h à 10 minutes",
            "Alerte visuelle immédiate en cas de surcharge de capacité d'une machine"
        ],
        codeSnippet: `/* Composant OWL de Planification Gantt */
import { Component, xml } from "@odoo/owl";
export class MrpGanttRenderer extends Component {
    static template = xml\`
        <div class="mrp-gantt-chart">
            <t t-foreach="props.workCenters" t-as="wc" t-key="wc.id">
                <div class="gantt-row" t-on-drop="(ev) => this._onDropOrder(ev, wc.id)">
                    <span class="wc-name" t-esc="wc.name"/>
                    <div class="tasks-container">
                        <!-- Rendu des blocs Gantt -->
                    </div>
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
        title: "Gestion Immobilière &amp; Location",
        category: "module",
        categoryLabel: "Module sur mesure",
        version: "v15-14",
        versionLabel: "Odoo 15 Community",
        description: "Module sur mesure de gestion des baux immobiliers, relances automatiques et facturation automatique des loyers.",
        impact: "-80% Impayés",
        impactLabel: "Taux de retard",
        tags: ["Real Estate", "Custom Module", "Cron Jobs", "Mail Templates"],
        problem: "Un gestionnaire de 400 appartements oubliait régulièrement d'appliquer les indexations de loyers et de réclamer les charges de copropriété.",
        solution: "Création d'un module de gestion immobilière dédié intégrant la fiche technique des lots, le calcul automatique d'indexation annuelle (IRL) et un système d'envoi automatique d'avis d'échéance par e-mail.",
        results: [
            "Gain de 3 jours de travail administratif par mois",
            "Indexation des loyers appliquée à 100% à la date anniversaire",
            "Baisse historique de 80% des retards de paiement grâce aux relances automatiques"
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
            # Récupération de l'indice IRL officiel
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
        problem: "La passerelle de paiement standard d'Odoo redirigeait les utilisateurs vers une page externe peu rassurante, augmentant le taux d'abandon de panier.",
        solution: "Intégration directe de Stripe Payment Element dans le flux de checkout Odoo, gérant de manière asynchrone la validation de paiement sans rechargement de page.",
        results: [
            "Augmentation de 15% du taux de conversion e-commerce",
            "Support de 12 méthodes de paiement locales européennes",
            "Conformité PCI-DSS simplifiée (les données bancaires ne transitent pas par Odoo)"
        ],
        codeSnippet: `/* Intégration JS du formulaire Stripe dans Odoo Web */
odoo.define('ecommerce_stripe.payment_element', function (require) {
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
        problem: "Les commissions des 30 commerciaux de l'entreprise étaient gérées sous Excel. Il y avait en moyenne 15% de litiges mensuels à cause de règles de calcul complexes dépendantes des remises accordées.",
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
    symptoms = fields.Text(string='Symptômes')
    prescription_ids = fields.One2many('medical.prescription', 'consultation_id', string='Prescriptions')

    def action_complete_consultation(self):
        self.ensure_one()
        # Création de l'acte de facturation automatique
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
        # Déclenchement de la réindexation asynchrone dans Elasticsearch
        self.env['elasticsearch.sync.queue'].queue_index_job(self.ids)
        return res

    def search_in_elasticsearch(self, search_term):
        es_client = self.env['elasticsearch.client'].get_instance()
        query = {
            "query": {
                "multi_match": {
                    "query": search_term,
                    "fields": ["name^3", "description", "barcode", "default_code"]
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
                # Création automatique de la demande de maintenance
                self.env['maintenance.request'].create({
                    'name': 'Maintenance Préventive de Seuil pour %s' % rec.name,
                    'equipment_id': rec.id,
                    'maintenance_type': 'preventive',
                    'user_id': rec.technician_user_id.id
                })
                rec.current_cycles = 0  # Reset`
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
        problem: "Le processus de recrutement manquait d'interactivité. Les candidats devaient envoyer leurs pièces justificatives par e-mail au fil de l'eau, saturant les boîtes de réception des RH.",
        solution: "Création d'un espace sécurisé 'Portail Candidat' dans Odoo Website. Les candidats y voient le statut de leur candidature en direct (entretien, test, offre) et y téléchargent leurs documents directement reliés au document management d'Odoo.",
        results: [
            "Centralisation de 100% des documents candidats dans Odoo RH",
            "Réduction du temps d'échange par e-mail de 40%",
            "Expérience candidat modernisée et conforme au RGPD"
        ],
        codeSnippet: `class CandidatePortalController(http.Controller):
    @http.route(['/my/candidacy'], type='http', auth='user', website=True)
    def my_candidacy(self, **kw):
        partner = request.env.user.partner_id
        applicant = request.env['hr.applicant'].search([('partner_id', '=', partner.id)], limit=1)
        if not applicant:
            return request.redirect('/')
        
        values = {
            'applicant': applicant,
            'stages': request.env['hr.recruitment.stage'].search([]),
        }
        return request.render('candidate_portal.index_template', values)`
    },
    {
        id: 15,
        title: "Connecteur Shopify Bi-Directionnel",
        category: "api",
        categoryLabel: "Intégration API",
        version: "v17",
        versionLabel: "Odoo 17 Enterprise",
        description: "Synchronisation automatique des stocks de sécurité, images, attributs produits et ventes entre Shopify et Odoo.",
        impact: "0 Doublon",
        impactLabel: "Erreurs de stock",
        tags: ["Shopify API", "Webhooks", "JSON", "Queue Job"],
        problem: "Un marchand de vêtements vendait sur Shopify et gérait sa logistique sur Odoo. Les ventes simultanées provoquaient régulièrement des ruptures de stock car la mise à jour des inventaires prenait 12 heures.",
        solution: "Développement d'un connecteur d'API temps réel basé sur les webhooks de Shopify. Odoo met à jour la quantité disponible de l'article sur Shopify à la seconde où un bon de livraison ou de réception est validé.",
        results: [
            "Suppression totale des ventes hors-stock",
            "Importation instantanée des commandes Shopify dans Odoo en moins d'une minute",
            "Mise à jour automatique des prix modifiés dans Odoo vers Shopify"
        ],
        codeSnippet: `class ShopifyConnector(models.AbstractModel):
    _name = 'shopify.connector'
    _description = 'Shopify Integration Services'

    def update_shopify_inventory(self, product):
        shopify_product_id = product.shopify_id
        qty_available = product.qty_available
        
        url = "https://%s/admin/api/2023-10/inventory_levels/set.json" % self.get_shopify_domain()
        headers = {"X-Shopify-Access-Token": self.get_access_token()}
        payload = {
            "location_id": self.get_shopify_location_id(),
            "inventory_item_id": product.shopify_inventory_item_id,
            "available": int(qty_available)
        }
        response = requests.post(url, headers=headers, json=payload)
        return response.status_code == 200`
    },
    {
        id: 16,
        title: "Éditeur Visuel de Rapports QWeb",
        category: "bi",
        categoryLabel: "BI & QWeb",
        version: "v16",
        versionLabel: "Odoo 16 Enterprise",
        description: "Interface intuitive drag-and-drop permettant de personnaliser les factures PDF et bons de commande sans toucher au code XML.",
        impact: "+70% Autonomie",
        impactLabel: "Équipe administrative",
        tags: ["QWeb", "XML", "Drag & Drop", "UI Design"],
        problem: "Chaque modification mineure de texte ou de design (logo, couleur, CGV) sur les factures PDF d'Odoo demandait l'intervention coûteuse d'un développeur.",
        solution: "Création d'un module d'édition visuelle en JavaScript qui parse le code XML QWeb et permet de modifier les marges, d'insérer des champs et de changer les couleurs de l'en-tête.",
        results: [
            "Le service administratif modifie ses templates de factures en autonomie",
            "Génération de rapports PDF propres, conformes aux chartes graphiques",
            "Baisse de 90% des demandes de support liées aux PDF"
        ],
        codeSnippet: `<!-- Surcharge du moteur de rendu QWeb pour intégration de styles dynamiques -->
<template id="custom_invoice_layout" inherit_id="web.external_layout_standard">
    <xpath expr="//div[@class='header']" position="replace">
        <div class="header" t-att-style="'color: ' + (o.company_id.primary_pdf_color or '#000000') + ';'">
            <div class="row">
                <div class="col-6">
                    <img t-if="o.company_id.logo" t-att-src="image_data_uri(o.company_id.logo)" style="max-height: 45px;" alt="Logo"/>
                </div>
                <div class="col-6 text-right">
                    <h3 t-field="o.company_id.name"/>
                </div>
            </div>
        </div>
    </xpath>
</template>`
    },
    {
        id: 17,
        title: "Anonymiseur de Base de Données RGPD",
        category: "sys",
        categoryLabel: "Performance & DevOps",
        version: "v15-14",
        versionLabel: "Odoo 15 Community",
        description: "Utilitaire de nettoyage des données nominatives pour la création sécurisée d'environnements de test et staging.",
        impact: "100% RGPD",
        impactLabel: "Sécurité des données",
        tags: ["GDPR", "Security", "PostgreSQL", "Data Scrubber"],
        problem: "Les développeurs utilisaient des sauvegardes de la base de production contenant des informations bancaires et personnelles réelles de clients, ce qui viole la politique de conformité RGPD.",
        solution: "Développement d'un script d'anonymisation intégré à Odoo qui remplace les noms, e-mails, téléphones, et coordonnées bancaires par des fausses données aléatoires (via Faker) tout en conservant la structure relationnelle des bases de données.",
        results: [
            "Anonymisation d'une base de 100 Go effectuée en moins de 10 minutes",
            "Conformité totale avec les auditeurs de sécurité interne",
            "Environnements de staging parfaitement exploitables sans risque de fuite de données"
        ],
        codeSnippet: `class DatabaseAnonymizer(models.TransientModel):
    _name = 'db.anonymizer'
    _description = 'GDPR Data Scrubbing Utility'

    def action_scrub_database(self):
        # Modification massive et directe des données sensibles pour des raisons de performance
        self.env.cr.execute("""
            UPDATE res_partner 
            SET name = 'Client Anonyme #' || id,
                email = 'client_' || id || '@test-anonyme.fr',
                phone = '0600000000',
                street = 'Rue fictive',
                city = 'Ville fictive'
            WHERE is_company = False;
        """)
        self.env.cr.execute("UPDATE res_partner_bank SET acc_number = 'FR76300060000012345678901' || id;")
        return True`
    },
    {
        id: 18,
        title: "Liaison GPS &amp; Télématique Flotte",
        category: "api",
        categoryLabel: "Intégration API",
        version: "v16",
        versionLabel: "Odoo 16 Enterprise",
        description: "Intégration des boîtiers GPS Geotab pour remonter automatiquement les kilomètres parcourus et les alertes moteur dans Odoo Fleet.",
        impact: "Zéro Oubli",
        impactLabel: "Suivi entretien",
        tags: ["Fleet", "GPS Integration", "IoT REST API", "Geotab"],
        problem: "Les conducteurs déclaraient rarement le kilométrage de leur véhicule dans Odoo, rendant impossible la planification des révisions obligatoires.",
        solution: "Mise en place d'une synchronisation quotidienne via API Geotab. Odoo récupère automatiquement le relevé d'odomètre et crée des alertes de maintenance à l'approche des paliers de révision.",
        results: [
            "Mise à jour quotidienne du kilométrage de 120 véhicules sans saisie",
            "Réduction de 25% des pannes lourdes de flotte par respect des échéances",
            "Alerte instantanée en cas de consommation anormale de carburant"
        ],
        codeSnippet: `class FleetVehicle(models.Model):
    _inherit = 'fleet.vehicle'

    geotab_device_id = fields.Char(string='ID Boîtier GPS Geotab')

    def sync_odometer_from_gps(self):
        # Appel API Geotab
        geotab_api = self.env['geotab.api.service'].connect()
        for vehicle in self.filtered('geotab_device_id'):
            gps_data = geotab_api.get_device_status(vehicle.geotab_device_id)
            if gps_data and 'odometer' in gps_data:
                self.env['fleet.vehicle.odometer'].create({
                    'vehicle_id': vehicle.id,
                    'value': gps_data['odometer'],
                    'date': fields.Date.today()
                })`
    },
    {
        id: 19,
        title: "Connecteur OData PowerBI - Odoo",
        category: "bi",
        categoryLabel: "BI & QWeb",
        version: "v17",
        versionLabel: "Odoo 17 Enterprise",
        description: "Exposition de modèles Odoo en flux OData sécurisés pour alimenter en direct des rapports décisionnels PowerBI.",
        impact: "Live BI",
        impactLabel: "Mise à jour rapports",
        tags: ["PowerBI", "OData API", "Reporting", "Business Intelligence"],
        problem: "La direction devait attendre la fin du mois pour consolider les ventes et marges de 5 filiales, les exports Excel depuis Odoo prenant plusieurs jours.",
        solution: "Développement d'un contrôleur d'API OData haute performance sous Odoo. Il expose les données de vente de manière structurée et sécurisée pour que PowerBI puisse s'y connecter directement.",
        results: [
            "Actualisation instantanée des tableaux de bord PowerBI de la direction",
            "Indicateurs clés consolidés à l'échelle du groupe en temps réel",
            "Gestion granulaire des accès aux données de vente selon le profil PowerBI"
        ],
        codeSnippet: `class ODataController(http.Controller):
    @http.route('/api/odata/v1/sale_report', type='json', auth='api_key')
    def get_sales_odata(self, **kwargs):
        # Récupération optimisée des données de vente consolidées
        records = request.env['sale.report'].search_read([], [
            'date', 'product_id', 'user_id', 'price_subtotal', 'product_uom_qty'
        ])
        return {
            'value': [{
                'Date': rec['date'],
                'ProductId': rec['product_id'][0] if rec['product_id'] else False,
                'SalespersonId': rec['user_id'][0] if rec['user_id'] else False,
                'Revenue': rec['price_subtotal'],
                'Quantity': rec['product_uom_qty']
            } for rec in records]
        }`
    },
    {
        id: 20,
        title: "Application Scan Barcode sur Zebra",
        category: "module",
        categoryLabel: "Module sur mesure",
        version: "v17",
        versionLabel: "Odoo 17 Enterprise",
        description: "Application mobile Android de scannage rapide de code-barres sur terminaux durcis Zebra pour la validation d'expéditions.",
        impact: "99.9% Précision",
        impactLabel: "Erreurs expédition",
        tags: ["Warehouse", "Zebra Scanner", "OWL Mobile", "Offline Cache"],
        problem: "Les préparateurs de commande faisaient régulièrement des inversions de produits lors de la mise en boîte, le système web Odoo standard n'étant pas assez rapide au scan.",
        solution: "Création d'une vue OWL mobile ultra-rapide optimisée pour les terminaux Zebra. L'interface utilise les événements matériels du laser du scanner pour valider les lignes d'expédition instantanément.",
        results: [
            "Taux d'erreur de colisage ramené de 3% à moins de 0.1%",
            "Vitesse de préparation de commande augmentée de 40%",
            "Signal sonore et vibrations distinctes en cas d'article erroné"
        ],
        codeSnippet: `/* Composant OWL de Scan Barcode Mobile */
import { Component, onMounted } from "@odoo/owl";
export class BarcodeValidator extends Component {
    static template = "barcode.ValidatorTemplate";
    
    setup() {
        onMounted(() => {
            // Écoute de l'événement natif Android envoyé par le scanner Zebra
            window.addEventListener('zebra_scan_received', this.onScanSuccess.bind(this));
        });
    }

    onScanSuccess(event) {
        const barcode = event.detail.barcode;
        const line = this.props.pickingLines.find(l => l.barcode === barcode);
        if (line) {
            this.env.model.incrementLineQty(line.id);
            this.playSuccessBeep();
        } else {
            this.playErrorBeep();
            this.env.services.notification.add("Produit non présent dans cette commande !", {type: 'danger'});
        }
    }
}`
    },
    {
        id: 21,
        title: "Calcul de Coûts Projets BTP (WBS)",
        category: "module",
        categoryLabel: "Module sur mesure",
        version: "v16",
        versionLabel: "Odoo 16 Enterprise",
        description: "Extension du module projet d'Odoo avec structure WBS multi-niveaux pour le suivi des coûts réels de chantiers de construction.",
        impact: "+18% Marge",
        impactLabel: "Rentabilité chantiers",
        tags: ["Construction", "Project Management", "Accounting", "WBS Tree"],
        problem: "Un groupe de BTP ne parvenait pas à identifier précisément les postes de dépenses déficitaires sur ses chantiers, les coûts de main d'œuvre et de matériaux étant consolidés globalement.",
        solution: "Développement d'un module de structure de découpage du projet (WBS). Les heures saisies sur feuilles de temps et les achats de matières premières sont affectés à des tâches de chantiers précises.",
        results: [
            "Vision analytique en direct du coût de revient par phase de chantier",
            "Alerte automatique dès dépassement de 85% du budget estimé d'un poste",
            "Marge opérationnelle globale améliorée de 18% par ajustement rapide"
        ],
        codeSnippet: `class ProjectTask(models.Model):
    _inherit = 'project.task'

    wbs_code = fields.Char(string='Code WBS (Structure)')
    budget_allocated = fields.Float(string='Budget Alloué')
    cost_materials = fields.Float(string='Coût Matériaux', compute='_compute_actual_costs', store=True)
    cost_labor = fields.Float(string='Coût Main d\'œuvre', compute='_compute_actual_costs', store=True)

    @api.depends('material_line_ids', 'timesheet_ids')
    def _compute_actual_costs(self):
        for task in self:
            # Calcul des coûts matières premières issus des réceptions
            task.cost_materials = sum(line.price_subtotal for line in task.material_line_ids)
            # Calcul du coût des feuilles de temps collaborateurs
            task.cost_labor = sum(ts.unit_amount * ts.employee_id.hourly_cost for ts in task.timesheet_ids)`
    },
    {
        id: 22,
        title: "Synchronisation HubSpot CRM - Odoo",
        category: "api",
        categoryLabel: "Intégration API",
        version: "v15-14",
        versionLabel: "Odoo 15 Enterprise",
        description: "Connecteur complet pour l'envoi asynchrone des leads marketing HubSpot vers le pipeline de ventes Odoo.",
        impact: "Zéro Perte",
        impactLabel: "Suivi opportunités",
        tags: ["CRM", "HubSpot API", "Sync Service", "Python REST"],
        problem: "L'équipe marketing générait des leads sur HubSpot, mais la transmission à l'équipe commerciale dans Odoo se faisait par export/import hebdomadaire, causant des retards de relance fatals.",
        solution: "Création d'une API middleware d'écoute bidirectionnelle. Dès qu'un lead HubSpot change de statut en 'Qualified', sa fiche contact et l'opportunité commerciale sont instantanément créées et affectées dans Odoo.",
        results: [
            "Délai de traitement d'un lead passé de 4 jours à 30 secondes",
            "Mise à jour automatique de la progression des ventes Odoo vers HubSpot",
            "Gestion avancée des conflits d'écritures et élimination des doublons"
        ],
        codeSnippet: `class HubSpotConnector(models.TransientModel):
    _name = 'hubspot.connector'
    
    def import_qualified_leads(self):
        api_url = "https://api.hubapi.com/crm/v3/objects/contacts"
        headers = {"Authorization": "Bearer %s" % self.env.company.hubspot_api_key}
        params = {"properties": "firstname,lastname,email,company,phone", "limit": 100}
        
        response = requests.get(api_url, headers=headers, params=params)
        if response.status_code == 200:
            contacts_data = response.json().get('results', [])
            for contact in contacts_data:
                props = contact.get('properties', {})
                email = props.get('email')
                if email and not self.env['res.partner'].search([('email', '=', email)]):
                    self.env['res.partner'].create({
                        'name': "%s %s" % (props.get('firstname', ''), props.get('lastname', '')),
                        'email': email,
                        'phone': props.get('phone'),
                        'company_name': props.get('company'),
                        'is_lead': True
                    })`
    },
    {
        id: 23,
        title: "Migration Odoo v14 à v17 Enterprise",
        category: "sys",
        categoryLabel: "Performance & DevOps",
        version: "v17",
        versionLabel: "Odoo 17 Enterprise",
        description: "Migration complète d'une base de données Odoo de 500 Go comptant 45 modules personnalisés et 12 ans d'historique.",
        impact: "<2h Arrêt",
        impactLabel: "Temps d'interruption",
        tags: ["Migration", "Database Upgrade", "PostgreSQL", "Scripts Python"],
        problem: "Un distributeur utilisait une version Odoo 14 obsolète. La migration vers Odoo 17 Enterprise présentait d'immenses risques de perte d'historique de ventes et de rupture de service.",
        solution: "Développement de scripts de pré-migration nettoyant les tables orphelines. Réécriture complète des 45 modules personnalisés vers la nouvelle API Odoo 17 et migration itérative testée en sandbox.",
        results: [
            "Aucune perte de données constatée sur les 12 millions d'écritures migrées",
            "Transition de production effectuée le dimanche en moins de 2 heures",
            "Performances système globales accélérées de 30% après migration"
        ],
        codeSnippet: `# Exemple de script d'adaptation de schéma SQL de transition
def pre_migration_sql_cleanup(cr):
    # Suppression des index inutilisés et correction des contraintes obsolètes
    cr.execute("""
        ALTER TABLE sale_order_line DROP CONSTRAINT IF EXISTS sale_order_line_qty_check;
        CREATE INDEX IF NOT EXISTS idx_sale_order_date_order ON sale_order(date_order);
    """)
    # Nettoyage des anciennes entrées du registre d'attachements système
    cr.execute("DELETE FROM ir_attachment WHERE res_model = 'mail.message' AND create_date < NOW() - INTERVAL '3 years';")`
    },
    {
        id: 24,
        title: "Géolocalisation des Pointages Salariés",
        category: "module",
        categoryLabel: "Module sur mesure",
        version: "v16",
        versionLabel: "Odoo 16 Community",
        description: "Contrôle de conformité de pointage horaire basé sur la géolocalisation GPS du mobile des techniciens itinérants.",
        impact: "Zéro Fraude",
        impactLabel: "Temps de présence",
        tags: ["HR", "Attendances", "GPS Geofencing", "Mobile"],
        problem: "Une entreprise d'installation à domicile constatait des incohérences entre les heures de présence déclarées par ses techniciens itinérants et le temps passé chez le client.",
        solution: "Création d'un module étendant le module 'Attendances' Odoo. Lors d'un clic sur 'Entrée' ou 'Sortie' depuis leur smartphone, Odoo valide que les coordonnées GPS du technicien correspondent au site d'intervention dans une limite de 100m.",
        results: [
            "Suppression totale des pointages fictifs",
            "Facturation des heures d'intervention clients fiable à 100%",
            "Acceptation sociale du système : respect strict du RGPD (aucun tracking en dehors des heures de pointage)"
        ],
        codeSnippet: `class HrAttendance(models.Model):
    _inherit = 'hr.attendance'

    check_in_latitude = fields.Float(string='Latitude Entrée')
    check_in_longitude = fields.Float(string='Longitude Entrée')
    is_geofenced = fields.Boolean(string='Dans la zone autorisée', compute='_check_geofencing', store=True)

    @api.depends('check_in_latitude', 'check_in_longitude', 'employee_id')
    def _check_geofencing(self):
        for attendance in self:
            # Récupération du site client associé à la mission du jour
            site = attendance.employee_id.get_current_assigned_site()
            if site and attendance.check_in_latitude:
                distance = attendance._calculate_distance(
                    attendance.check_in_latitude, attendance.check_in_longitude,
                    site.latitude, site.longitude
                )
                attendance.is_geofenced = (distance <= 100.0) # Moins de 100 mètres
            else:
                attendance.is_geofenced = True`
    },
    {
        id: 25,
        title: "Configurateur E-Commerce Box Cadeaux",
        category: "portal",
        categoryLabel: "Web & E-commerce",
        version: "v17",
        versionLabel: "Odoo 17 Enterprise",
        description: "Interface e-commerce interactive permettant de composer des paniers gourmands sur-mesure connectés aux stocks d'Odoo.",
        impact: "+30% Panier",
        impactLabel: "Valeur moyenne",
        tags: ["E-commerce", "OWL Component", "Inventory Sync", "Custom Checkout"],
        problem: "Les clients d'une épicerie fine e-commerce souhaitaient créer des coffrets cadeaux personnalisés. Le site standard d'Odoo ne permettait pas de gérer les contraintes de volume de boîte.",
        solution: "Création d'un visualiseur OWL interactif en front-end. Le client choisit son format de boîte, puis y dépose virtuellement ses articles. Odoo calcule la place disponible en direct selon le poids/volume et met à jour le tarif.",
        results: [
            "Augmentation de 30% du panier moyen d'achat",
            "Zéro commande impossible à préparer par rapport au volume physique de la boîte",
            "Liaison automatique du coffret généré à l'ordre de préparation de l'entrepôt"
        ],
        codeSnippet: `/* Code partiel d'un contrôleur de commande coffret */
class GiftBoxController(http.Controller):
    @http.route('/shop/giftbox/create', type='json', auth='public', website=True)
    def create_custom_giftbox(self, box_size_id, items_list):
        # Récupération de la commande en cours
        sale_order = request.website.sale_get_order(force_create=True)
        # Ajout de la boîte principale
        sale_order._cart_update(product_id=int(box_size_id), line_id=None, set_qty=1)
        # Ajout des composants choisis dans la boîte
        for item in items_list:
            sale_order._cart_update(
                product_id=int(item['id']),
                line_id=None,
                set_qty=int(item['qty']),
                linked_line_id=sale_order.order_line.filtered(lambda l: l.product_id.id == int(box_size_id)).id
            )
        return {'success': True}`
    },
    {
        id: 26,
        title: "Application Client Mobile (Flutter)",
        category: "api",
        categoryLabel: "Intégration API",
        version: "v17",
        versionLabel: "Odoo 17 Enterprise",
        description: "Développement d'une application iOS &amp; Android en Flutter connectée à Odoo pour le suivi des commandes et tickets de support B2B.",
        impact: "4.8/5 Apple Store",
        impactLabel: "Note de l'application",
        tags: ["Flutter", "JSON-RPC API", "Helpdesk", "Push Notifications"],
        problem: "Les clients industriels d'un constructeur de machines de précision devaient allumer un ordinateur et se connecter à un portail web complexe pour signaler des pannes ou suivre leurs commandes de pièces de rechange.",
        solution: "Création d'une application mobile en Flutter. L'authentification et les échanges de données se font directement via l'API RPC d'Odoo, intégrant des notifications push en cas d'envoi de colis ou d'avancement de ticket.",
        results: [
            "80% des tickets de support client ouverts directement sur mobile",
            "Temps moyen de résolution des pannes critiques réduit de 6h grâce à la réactivité",
            "Mise en place de notifications push directes depuis l'application helpdesk"
        ],
        codeSnippet: `/* API d'écoute de notifications push personnalisées */
class MobilePushNotification(models.Model):
    _name = 'mobile.push.notification'
    _description = 'Push Notification Service for Mobile App'

    def send_push_to_user(self, user_id, title, message):
        user = self.env['res.users'].browse(user_id)
        device_tokens = user.partner_id.mobile_device_ids.mapped('token')
        if device_tokens:
            payload = {
                "registration_ids": device_tokens,
                "notification": {
                    "title": title,
                    "body": message,
                    "sound": "default"
                }
            }
            # Envoi vers Google Firebase (FCM)
            requests.post("https://fcm.googleapis.com/fcm/send", json=payload, headers={
                "Authorization": "key=" + self.env['ir.config_parameter'].sudo().get_param('fcm.api_key')
            })`
    },
    {
        id: 27,
        title: "Lecteur IA de Relevés Bancaires OCR",
        category: "accounting",
        categoryLabel: "Compta & Fiscalité",
        version: "v16",
        versionLabel: "Odoo 16 Enterprise",
        description: "Intégration de modèles de Deep Learning pour l'analyse OCR et le rapprochement comptable automatique des relevés bancaires PDF complexes.",
        impact: "+85% Vitesse",
        impactLabel: "Rapprochement bancaire",
        tags: ["Accounting", "OCR API", "Machine Learning", "PDF Parsing"],
        problem: "Un cabinet d'expertise comptable passait 4 jours par mois à ressaisir à la main les lignes de relevés bancaires papier ou PDF numérisés de ses clients.",
        solution: "Développement d'un parseur OCR basé sur une API de reconnaissance intelligente. Le module extrait le tableau des transactions du PDF, mappe les tiers par rapport à la base Odoo et pré-valide le rapprochement comptable.",
        results: [
            "Traitement de 50 pages de relevés bancaires en moins de 2 minutes",
            "Taux de rapprochement correct automatique de 85% lors du premier passage",
            "Élimination complète des fautes de frappe de saisie comptable"
        ],
        codeSnippet: `class BankStatementImport(models.TransientModel):
    _inherit = 'account.bank.statement.import'

    def parse_pdf_via_ocr(self, pdf_file):
        # Envoi au service de Deep Learning OCR
        ocr_service_url = "https://api.ocr-accounting.com/v1/extract"
        response = requests.post(ocr_service_url, files={'file': pdf_file})
        if response.status_code == 200:
            extracted_lines = response.json().get('transactions', [])
            statement_lines = []
            for line in extracted_lines:
                statement_lines.append({
                    'date': line['date'],
                    'name': line['description'],
                    'amount': float(line['amount'])
                })
            return statement_lines
        return []`
    },
    {
        id: 28,
        title: "Chatbot IA Support Client Vectoriel",
        category: "portal",
        categoryLabel: "Web & E-commerce",
        version: "v17",
        versionLabel: "Odoo 17 Enterprise",
        description: "Intégration d'un agent conversationnel IA exploitant la base de connaissances d'Odoo Helpdesk pour répondre aux requêtes de niveau 1.",
        impact: "-50% Volume tickets",
        impactLabel: "Tickets support niveau 1",
        tags: ["AI", "OpenAI API", "Vector Search", "Helpdesk"],
        problem: "Le service client d'un grand constructeur d'imprimantes 3D était saturé par des questions simples et répétitives dont les réponses figuraient déjà dans les notices.",
        solution: "Création d'un bot IA dans Odoo Livechat. Le bot interroge une base de données de vecteurs de la FAQ technique pour générer des réponses précises avec sources.",
        results: [
            "Division par 2 du nombre de tickets ouverts manuellement",
            "Disponibilité du service client 24h/24 et 7j/7 dans 5 langues",
            "Transfert transparent et immédiat à un agent humain si la question est jugée complexe"
        ],
        codeSnippet: `class LivechatChatbot(models.Model):
    _inherit = 'im_livechat.channel'

    def get_ai_response(self, user_message):
        # Génération d'embeddings et recherche de la FAQ Odoo la plus pertinente
        embedding = self.env['ai.vector.service'].generate_embedding(user_message)
        faq_match = self.env['slide.slide'].search_vector_nearest(embedding, limit=1)
        
        # Envoi à GPT pour reformulation polie
        response = self.env['openai.client'].generate_answer(
            prompt=user_message,
            context=faq_match.html_content
        )
        return response`
    },
    {
        id: 29,
        title: "Portail Fournisseur &amp; Enchères RFQ",
        category: "portal",
        categoryLabel: "Web & E-commerce",
        version: "v16",
        versionLabel: "Odoo 16 Community",
        description: "Espace sécurisé de négociation où les sous-traitants répondent aux demandes de prix (RFQ) et déposent leurs devis.",
        impact: "-12% Coût achats",
        impactLabel: "Moyenne économisée",
        tags: ["Purchase", "Portal", "Vendor Bidding", "XML Views"],
        problem: "Les acheteurs d'une entreprise industrielle devaient envoyer 5 e-mails à 5 fournisseurs à chaque achat, puis compiler les devis reçus manuellement, entraînant des délais administratifs de 10 jours.",
        solution: "Création d'un module d'enchères inversées. Les fournisseurs sélectionnés reçoivent un e-mail avec lien d'accès unique vers Odoo. Ils saisissent leurs prix en direct, ce qui met à jour le comparatif d'achat automatiquement.",
        results: [
            "Durée du processus d'achat réduite de 10 à 3 jours",
            "Économie moyenne de 12% sur les matières premières par mise en concurrence directe",
            "Traçabilité totale des offres pour les audits de certification ISO 9001"
        ],
        codeSnippet: `class PurchaseOrder(models.Model):
    _inherit = 'purchase.order'

    portal_bidding_enabled = fields.Boolean(string='Activer les enchères portail', default=True)
    bid_deadline = fields.Datetime(string='Date limite dépôt')

    def action_notify_vendors_for_bids(self):
        self.ensure_one()
        for line in self.partner_ids:
            # Génération d'un token sécurisé pour le lien d'accès sans mot de passe
            token = self.env['purchase.bid.token'].generate_token(self.id, line.id)
            # Envoi du mail d'invitation à soumissionner
            template = self.env.ref('purchase_portal_bidding.email_template_bid_invite')
            template.with_context(token=token).send_mail(self.id, force_send=True)`
    },
    {
        id: 30,
        title: "Validation et Facturation Feuilles de Temps",
        category: "accounting",
        categoryLabel: "Compta & Fiscalité",
        version: "v15-14",
        versionLabel: "Odoo 15 Enterprise",
        description: "Workflow de validation multi-niveaux des feuilles de temps collaborateurs avant émission des factures clients.",
        impact: "100% Validé",
        impactLabel: "Facturation sans erreur",
        tags: ["Timesheet", "HR", "Approvals", "Project Accounting"],
        problem: "Un cabinet de conseil facturait des heures de consultants non validées par les chefs de projet, provoquant de nombreux avoirs comptables et des retards de paiement.",
        solution: "Mise en place d'un statut de blocage sur les feuilles de temps. Le consultant soumet sa semaine, le chef de projet la valide et le système débloque automatiquement la ligne pour le facturation à l'heure réelle.",
        results: [
            "Zéro émission de factures avec heures erronées",
            "Délai moyen d'encaissement (DSO) réduit de 15 jours par validation amont",
            "Tableaux de bord d'analyse de rentabilité consultants mis à jour en direct"
        ],
        codeSnippet: `class AccountAnalyticLine(models.Model):
    _inherit = 'account.analytic.line'

    state = fields.Selection([
        ('draft', 'Brouillon'),
        ('submitted', 'Soumis'),
        ('approved', 'Validé par Manager'),
        ('invoiced', 'Facturé')
    ], default='draft', string='État de validation')

    def action_submit_timesheet(self):
        self.write({'state': 'submitted'})

    def action_approve_timesheet(self):
        # Seul le manager de projet peut valider
        for line in self:
            if line.project_id.user_id != self.env.user:
                raise UserError("Seul le chef de projet peut valider ces heures.")
            line.write({'state': 'approved'})`
    },
    {
        id: 31,
        title: "Déploiement Odoo Kubernetes Haute Disponibilité",
        category: "sys",
        categoryLabel: "Performance & DevOps",
        version: "v17",
        versionLabel: "Odoo 17 Enterprise",
        description: "Architecture de production scalable sur Azure AKS avec clustering PostgreSQL, instances Odoo stateless et stockage de sessions Redis.",
        impact: "99.99% Uptime",
        impactLabel: "Disponibilité annuelle",
        tags: ["Kubernetes", "Docker", "PostgreSQL Clustering", "DevOps"],
        problem: "L'instance Odoo unique d'un grand réseau de distribution plantait régulièrement lors des pics de fréquentation (Black Friday), bloquant les ventes physiques et en ligne.",
        solution: "Découpage de l'application en microservices Kubernetes. Odoo s'exécute dans des conteneurs stateless qui s'auto-échelonnent (Auto-scaling) en fonction du processeur, connectés à une grappe de serveurs PostgreSQL.",
        results: [
            "Résistance à des pics de 10 000 utilisateurs simultanés sans ralentissement",
            "Uptime annuel garanti de 99.99%",
            "Déploiements et mises à jour en production sans interruption de service"
        ],
        codeSnippet: `# Extrait de configuration Deployment Kubernetes (YAML)
# Deployment odoo-web
apiVersion: apps/v1
kind: Deployment
metadata:
  name: odoo-web
spec:
  replicas: 4
  template:
    spec:
      containers:
      - name: odoo
        image: custom-odoo-prod:17.0
        env:
        - name: HOST
          value: postgres-db-service
        - name: REDIS_HOST
          value: redis-session-service
        resources:
          limits:
            cpu: "2"
            memory: 4Gi
          requests:
            cpu: "500m"
            memory: 2Gi`
    },
    {
        id: 32,
        title: "Module Contrôle Qualité Réception",
        category: "module",
        categoryLabel: "Module sur mesure",
        version: "v16",
        versionLabel: "Odoo 16 Enterprise",
        description: "Formulaires de contrôle qualité personnalisés obligatoires lors de la réception de matières premières critiques avec signature électronique.",
        impact: "-50% Déchets",
        impactLabel: "Matières non-conformes",
        tags: ["Quality", "Manufacturing", "Signatures", "Warehouse"],
        problem: "L'usine de fabrication de produits médicaux intégrait parfois des plastiques non-conformes en production car les contrôles à la réception en entrepôt étaient informels et oubliés.",
        solution: "Intégration d'un point de contrôle qualité obligatoire bloquant le transfert en stock. L'opérateur doit remplir un formulaire d'évaluation et signer électroniquement pour libérer les articles.",
        results: [
            "Zéro défaut matière première constaté sur les chaînes de montage",
            "Traçabilité totale requise pour les certifications médicales ISO 13485",
            "Réduction de 50% du taux de rebuts en cours de fabrication"
        ],
        codeSnippet: `class QualityCheck(models.Model):
    _inherit = 'quality.check'

    inspector_signature = fields.Binary(string='Signature Inspecteur', required=True)
    conformity_checklist = fields.Boolean(string='Conformité visuelle et dimensionnelle validée')

    def action_pass_quality_control(self):
        self.ensure_one()
        if not self.conformity_checklist or not self.inspector_signature:
            raise UserError("Vous devez valider la checklist et signer le rapport de contrôle.")
        self.write({'quality_state': 'pass', 'control_date': fields.Datetime.now()})
        # Libération automatique du stock bloqué
        self.picking_id.action_release_quarantine()`
    },
    {
        id: 33,
        title: "Commandes Inter-Compagnies Automatisées",
        category: "module",
        categoryLabel: "Module sur mesure",
        version: "v17",
        versionLabel: "Odoo 17 Enterprise",
        description: "Génération automatique d'un bon de commande fournisseur (PO) lorsqu'une filiale valide un bon de commande client (SO).",
        impact: "100% Synchrone",
        impactLabel: "Flux inter-sociétés",
        tags: ["Sales", "Purchase", "Multi-Company", "Workflow Automation"],
        problem: "Un groupe composé de 3 filiales de distribution et 1 centrale d'achat passait des heures à recréer manuellement les commandes de vente en commandes d'achat entre sociétés.",
        solution: "Mise en place d'un automatisme inter-compagnies sécurisé. Dès qu'un client achète chez la filiale A, Odoo génère la commande d'achat de la filiale A vers la centrale, et la commande de vente correspondante dans la centrale.",
        results: [
            "Plus aucune erreur de saisie de référence ou de quantité entre sociétés",
            "Délai d'administration des commandes internes annulé",
            "Calcul des prix de transfert internes et marges consolidées automatiques"
        ],
        codeSnippet: `class SaleOrder(models.Model):
    _inherit = 'sale.order'

    def action_confirm(self):
        res = super(SaleOrder, self).action_confirm()
        for order in self:
            if order.partner_id.is_subsidiary:
                # Création automatique de la commande d'achat miroir
                self.env['purchase.order'].sudo().create({
                    'partner_id': order.company_id.partner_id.id, # La société vendeuse est le fournisseur
                    'company_id': order.partner_id.subsidiary_company_id.id,
                    'origin': order.name,
                    'order_line': [(0, 0, {
                        'product_id': line.product_id.id,
                        'name': line.name,
                        'product_qty': line.product_uom_qty,
                        'price_unit': line.product_id.standard_price, # Prix de transfert de base
                        'date_planned': fields.Datetime.now()
                    }) for line in order.order_line]
                })
        return res`
    }
];

// App initialization on DOM load
document.addEventListener("DOMContentLoaded", () => {
    initNavbar();
    renderProjects(PROJECTS_DATA);
    initFilters();
    initModal();
    initOdooSimulator();
    initContactForm();
});

// 1. Navigation & Sticky Navbar behavior
function initNavbar() {
    const navbar = document.querySelector(".navbar");
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    // Scroll effect
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = "0 8px 30px rgba(0, 0, 0, 0.4)";
            navbar.style.height = "70px";
        } else {
            navbar.style.boxShadow = "none";
            navbar.style.height = "80px";
        }
        
        // Active link on scroll
        let fromTop = window.scrollY + 100;
        navLinks.forEach(link => {
            let section = document.querySelector(link.hash);
            if (section &&
                section.offsetTop <= fromTop &&
                section.offsetTop + section.offsetHeight > fromTop) {
                link.classList.add("active");
            } else {
                link.classList.remove("active");
            }
        });
    });

    // Mobile menu toggle
    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            menuToggle.classList.toggle("active");
            navMenu.classList.toggle("active");
            
            // Toggle hamburger layout
            const bars = menuToggle.querySelectorAll(".bar");
            if (menuToggle.classList.contains("active")) {
                bars[0].style.transform = "rotate(-45deg) translate(-5px, 6px)";
                bars[1].style.opacity = "0";
                bars[2].style.transform = "rotate(45deg) translate(-5px, -6px)";
            } else {
                bars[0].style.transform = "none";
                bars[1].style.opacity = "1";
                bars[2].style.transform = "none";
            }
        });
        
        // Close menu on link click
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                menuToggle.classList.remove("active");
                navMenu.classList.remove("active");
                menuToggle.querySelectorAll(".bar").forEach(bar => bar.style.transform = "none");
                menuToggle.querySelector(".bar:nth-child(2)").style.opacity = "1";
            });
        });
    }
}

// 2. Rendering Projects Grid
function renderProjects(projects) {
    const grid = document.getElementById("projects-grid");
    const countBadge = document.getElementById("project-count");
    const emptyState = document.getElementById("empty-state");

    if (!grid) return;

    grid.innerHTML = "";
    countBadge.textContent = projects.length;

    if (projects.length === 0) {
        emptyState.style.display = "block";
        grid.style.display = "none";
        return;
    }

    emptyState.style.display = "none";
    grid.style.display = "grid";

    projects.forEach(project => {
        const card = document.createElement("div");
        card.className = "project-card";
        card.setAttribute("data-id", project.id);
        
        // Compose tags html
        const tagsHtml = project.tags
            .slice(0, 3)
            .map(tag => `<span class="card-tag">${tag}</span>`)
            .join("");

        card.innerHTML = `
            <div>
                <div class="card-top">
                    <span class="category-tag">${project.categoryLabel}</span>
                    <span class="version-badge">${project.version === "v15-14" ? "Odoo 15-14" : project.version.toUpperCase().replace("V", "Odoo ")}</span>
                </div>
                <h3>${project.title}</h3>
                <p class="card-description">${project.description}</p>
            </div>
            <div>
                <div class="card-metrics">
                    <span class="metric-lbl">${project.impactLabel || "Impact"} :</span>
                    <span class="metric-val">${project.impact}</span>
                </div>
                <div class="card-tags">
                    ${tagsHtml}
                    ${project.tags.length > 3 ? `<span class="card-tag">+${project.tags.length - 3}</span>` : ""}
                </div>
                <div class="card-footer">
                    <button class="btn-details">
                        En savoir plus 
                        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                    </button>
                </div>
            </div>
        `;

        // Click handler to open details modal
        card.addEventListener("click", () => openProjectModal(project.id));
        grid.appendChild(card);
    });
}

// 3. Filtering & Search logic
let activeFilters = {
    search: "",
    category: "all",
    version: "all"
};

function initFilters() {
    const searchInput = document.getElementById("project-search");
    const categoryContainer = document.getElementById("category-filters");
    const versionContainer = document.getElementById("version-filters");
    const resetBtn = document.getElementById("reset-filters");

    // Search Keyup
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            activeFilters.search = e.target.value.toLowerCase().trim();
            filterProjects();
        });
    }

    // Category click
    if (categoryContainer) {
        categoryContainer.addEventListener("click", (e) => {
            const btn = e.target.closest(".filter-btn");
            if (!btn) return;
            
            categoryContainer.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeFilters.category = btn.dataset.category;
            filterProjects();
        });
    }

    // Version click
    if (versionContainer) {
        versionContainer.addEventListener("click", (e) => {
            const btn = e.target.closest(".filter-btn");
            if (!btn) return;
            
            versionContainer.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeFilters.version = btn.dataset.version;
            filterProjects();
        });
    }

    // Reset btn
    if (resetBtn) {
        resetBtn.addEventListener("click", () => {
            activeFilters.search = "";
            activeFilters.category = "all";
            activeFilters.version = "all";
            
            if (searchInput) searchInput.value = "";
            
            if (categoryContainer) {
                categoryContainer.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
                categoryContainer.querySelector('[data-category="all"]').classList.add("active");
            }
            if (versionContainer) {
                versionContainer.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
                versionContainer.querySelector('[data-version="all"]').classList.add("active");
            }
            
            filterProjects();
        });
    }
}

function filterProjects() {
    const filtered = PROJECTS_DATA.filter(project => {
        // Search filter
        const matchesSearch = !activeFilters.search || 
            project.title.toLowerCase().includes(activeFilters.search) ||
            project.description.toLowerCase().includes(activeFilters.search) ||
            project.problem.toLowerCase().includes(activeFilters.search) ||
            project.solution.toLowerCase().includes(activeFilters.search) ||
            project.tags.some(tag => tag.toLowerCase().includes(activeFilters.search));
            
        // Category filter
        const matchesCategory = activeFilters.category === "all" || project.category === activeFilters.category;
        
        // Version filter
        const matchesVersion = activeFilters.version === "all" || project.version === activeFilters.version;
        
        return matchesSearch && matchesCategory && matchesVersion;
    });

    renderProjects(filtered);
}

// 4. Modal handler for project details
function initModal() {
    const modal = document.getElementById("project-modal");
    const closeBtn = document.getElementById("modal-close");

    if (!modal) return;

    // Close modal click
    closeBtn.addEventListener("click", closeModal);
    
    // Close modal on click outside content card
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close modal on escape key
    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("open")) {
            closeModal();
        }
    });
}

function openProjectModal(id) {
    const modal = document.getElementById("project-modal");
    const modalContent = document.getElementById("modal-body-content");
    const project = PROJECTS_DATA.find(p => p.id === id);

    if (!project || !modal || !modalContent) return;

    const tagsHtml = project.tags.map(t => `<span class="card-tag">${t}</span>`).join("");
    const resultsHtml = project.results.map(r => `<li>✓ ${r}</li>`).join("");
    
    // Format version label
    let versionText = project.version === "v15-14" ? "Odoo 15 - 14" : project.version.toUpperCase().replace("V", "Odoo ");

    modalContent.innerHTML = `
        <div class="modal-header-section">
            <h2>${project.title}</h2>
            <div class="modal-meta">
                <span class="category-tag">${project.categoryLabel}</span>
                <span class="version-badge">${versionText}</span>
                <span class="card-tag" style="background: rgba(0, 229, 255, 0.1); color: var(--accent-cyan); border-color: var(--accent-cyan-glow)">${project.impact}</span>
            </div>
        </div>
        
        <div class="modal-grid-details">
            <div class="modal-content-left">
                <h4>Le Défi Client (Problématique)</h4>
                <p>${project.problem}</p>
                
                <h4>Notre Solution sur-mesure</h4>
                <p>${project.solution}</p>
                
                <h4>Résultats Importants</h4>
                <ul class="modal-specs-list" style="margin-bottom: 24px;">
                    ${resultsHtml}
                </ul>
                
                ${project.codeSnippet ? `
                    <h4>Extrait de Code (Odoo Framework Customization)</h4>
                    <div style="background: #04030a; border: 1px solid var(--border-color); border-radius: var(--radius-sm); padding: 20px; overflow-x: auto; margin-top: 10px;">
                        <pre style="margin: 0; font-family: monospace; font-size: 0.85rem; color: #a9b2c3; line-height: 1.5;"><code>${escapeHTML(project.codeSnippet)}</code></pre>
                    </div>
                ` : ""}
            </div>
            
            <div class="modal-content-right">
                <h4>Fiche Technique</h4>
                <ul class="modal-specs-list">
                    <li>
                        <span class="spec-lbl">Application :</span>
                        <span class="spec-val">${project.categoryLabel}</span>
                    </li>
                    <li>
                        <span class="spec-lbl">Version ERP :</span>
                        <span class="spec-val">${versionText}</span>
                    </li>
                    <li>
                        <span class="spec-lbl">Indicateur Clé :</span>
                        <span class="spec-val hl">${project.impact}</span>
                    </li>
                    <li>
                        <span class="spec-lbl">Métrique d'impact :</span>
                        <span class="spec-val">${project.impactLabel}</span>
                    </li>
                    <li>
                        <span class="spec-lbl">Technologies :</span>
                        <span class="spec-val">${project.tags.slice(0, 2).join(', ')}</span>
                    </li>
                </ul>
                <div style="margin-top: 24px; display: flex; flex-direction: column; gap: 10px;">
                    <a href="#contact" class="btn btn-primary btn-sm btn-block" onclick="closeModal()">Discuter d'un besoin similaire</a>
                </div>
            </div>
        </div>
    `;

    modal.classList.add("open");
    document.body.style.overflow = "hidden"; // Prevent background scroll
}

function closeModal() {
    const modal = document.getElementById("project-modal");
    if (!modal) return;
    
    modal.classList.remove("open");
    document.body.style.overflow = ""; // Re-enable scroll
}

// Utility to escape HTML code snippets
function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}

// 5. Interactive Odoo Simulator / Architect Playground
function initOdooSimulator() {
    const checkboxes = document.querySelectorAll(".module-checkbox-card input, .custom-features-list input");
    const estModulesCount = document.getElementById("est-modules-count");
    const estTime = document.getElementById("est-time");
    const estComplexity = document.getElementById("est-complexity");
    const estPrice = document.getElementById("est-price");
    
    const uiLayer = document.getElementById("bp-ui-layer");
    const appLayer = document.getElementById("bp-app-layer");
    const dbLayer = document.getElementById("bp-db-layer");
    
    const ctaPrefill = document.getElementById("prefill-contact-config");

    if (!checkboxes.length) return;

    function updateCalculations() {
        let coreModules = ["CRM"]; // CRM is core, checked and disabled
        let customServices = [];
        let totalPricePoints = 5; // Base price CRM points
        let totalTimeDays = 3; // Base time CRM days
        
        checkboxes.forEach(chk => {
            if (chk.checked) {
                const priceVal = parseInt(chk.dataset.price) || 0;
                const timeVal = parseInt(chk.dataset.time) || 0;
                
                totalPricePoints += priceVal;
                totalTimeDays += timeVal;
                
                if (chk.id && chk.id.startsWith("mod-")) {
                    coreModules.push(chk.value);
                } else if (chk.id && chk.id.startsWith("feat-")) {
                    customServices.push(chk.value);
                }
            }
        });

        // Set counts
        estModulesCount.textContent = coreModules.length + " App(s)";
        estTime.textContent = totalTimeDays + " Jours-Hommes";
        
        // Complexity calculations
        let complexityText = "Simple (Configuration standard)";
        if (totalTimeDays > 15 && totalTimeDays <= 30) {
            complexityText = "Moyenne (Intégration et ajustements)";
        } else if (totalTimeDays > 30) {
            complexityText = "Élevée (Architecture d'entreprise sur-mesure)";
        }
        estComplexity.textContent = complexityText;

        // Price formatting
        let finalPrice = totalPricePoints * 300; // 300€ per point
        estPrice.textContent = finalPrice.toLocaleString("fr-FR") + " €";

        // Update Blueprint Graphic
        updateBlueprintGraphic(coreModules, customServices);
    }

    function updateBlueprintGraphic(coreModules, customServices) {
        // UI Layer
        uiLayer.innerHTML = '<span class="bp-box">Odoo Backend UI</span>';
        if (coreModules.includes("Ecommerce")) {
            uiLayer.innerHTML += '<span class="bp-box">Boutique Web (HTML5/OWL)</span>';
        }
        if (customServices.includes("OWL-Widget")) {
            uiLayer.innerHTML += '<span class="bp-box">Widgets OWL avancés</span>';
        }

        // App Layer
        appLayer.innerHTML = '';
        coreModules.forEach(mod => {
            let label = mod;
            if (mod === "CRM") label = "Module Ventes & CRM";
            if (mod === "Facturation") label = "Moteur Comptable";
            if (mod === "Inventory") label = "Inventaire & Logistique";
            if (mod === "MRP") label = "Ordonnancement MRP";
            if (mod === "Ecommerce") label = "Gestion Site Web";
            if (mod === "HR") label = "Module Salariés & RH";
            appLayer.innerHTML += `<span class="bp-box">${label}</span>`;
        });
        
        if (customServices.includes("API")) {
            appLayer.innerHTML += '<span class="bp-box">API REST Router</span>';
        }

        // DB Layer
        dbLayer.innerHTML = '<span class="bp-box db">PostgreSQL DB</span>';
        if (customServices.includes("K8s-Deploy")) {
            dbLayer.innerHTML += '<span class="bp-box db">Redis Session Storage</span>';
            dbLayer.innerHTML += '<span class="bp-box db">Load Balancer</span>';
        }
    }

    // Attach listeners
    checkboxes.forEach(chk => {
        chk.addEventListener("change", updateCalculations);
    });

    // CTA Prefill contact form
    if (ctaPrefill) {
        ctaPrefill.addEventListener("click", () => {
            const formSubject = document.getElementById("form-subject");
            const formMessage = document.getElementById("form-message");
            
            let selectedApps = [];
            checkboxes.forEach(chk => {
                if (chk.checked) {
                    selectedApps.push(chk.value);
                }
            });

            if (formSubject && formMessage) {
                formSubject.value = "Demande d'architecture Odoo personnalisée";
                formMessage.value = `Bonjour,

J'aimerais obtenir un devis détaillé pour l'architecture simulée suivante :
- Applications activées : ${selectedApps.join(", ")}
- Estimation indicative simulée : ${estPrice.textContent}
- Temps de charge estimé : ${estTime.textContent}

Merci de me recontacter pour planifier une réunion de cadrage.`;
                
                // Scroll to contact section
                document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
                
                // visual confirmation alert
                const notification = document.createElement("div");
                notification.style.position = "fixed";
                notification.style.bottom = "20px";
                notification.style.right = "20px";
                notification.style.background = "var(--primary-color)";
                notification.style.color = "#fff";
                notification.style.padding = "14px 24px";
                notification.style.borderRadius = "8px";
                notification.style.boxShadow = "0 8px 30px rgba(0,0,0,0.5)";
                notification.style.zIndex = "2000";
                notification.style.fontFamily = "var(--font-title)";
                notification.style.fontWeight = "600";
                notification.textContent = "✓ Configurations importées dans le formulaire !";
                
                document.body.appendChild(notification);
                setTimeout(() => {
                    notification.style.opacity = "0";
                    notification.style.transition = "opacity 0.5s ease";
                    setTimeout(() => notification.remove(), 500);
                }, 3000);
            }
        });
    }

    // Initial render
    updateCalculations();
}

// 6. Contact Form submission validation
function initContactForm() {
    const form = document.getElementById("contact-form");
    const successMsg = document.getElementById("form-success-msg");

    if (!form || !successMsg) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        // Get values
        const name = document.getElementById("form-name").value;
        const email = document.getElementById("form-email").value;
        const subject = document.getElementById("form-subject").value;
        const message = document.getElementById("form-message").value;

        if (name && email && subject && message) {
            // Animate submission
            const btn = document.getElementById("form-submit-btn");
            btn.textContent = "Envoi en cours...";
            btn.disabled = true;
            
            setTimeout(() => {
                successMsg.style.display = "flex";
                form.reset();
                btn.textContent = "Envoyer ma demande";
                btn.disabled = false;
                
                // Hide success message after 5 seconds
                setTimeout(() => {
                    successMsg.style.display = "none";
                }, 5000);
            }, 1200);
        }
    });

    // Simulated CV Download
    const cvBtn = document.getElementById("download-cv-btn");
    if (cvBtn) {
        cvBtn.addEventListener("click", (e) => {
            e.preventDefault();
            alert("Téléchargement du CV d'Alexandre Dupont (Simulé en PDF).");
        });
    }
}
