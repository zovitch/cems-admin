/**
 * @fileoverview French (CN) localization file for the CEMS Admin application
 *
 * This file contains all text translations for the French language version of the application.
 * The translations are organized by resource type and field names, matching the application's data structure.
 *
 * The translation object includes resources for various entities such as:
 * - Equipment uptimes and monitoring
 * - Categories and classification
 * - Fixture requests and tracking
 * - Building maintenance requests
 * - Machine/equipment management
 * - User profiles and locations
 * - Manufacturer information
 * - Repair and maintenance tracking (R3 system)
 * - Failure, repair, and analysis codes
 * - Common UI elements and notifications
 *
 * Some keys use the format "singular |||| plural" to provide both forms of a term.
 *
 * @module locales/fr
 * @exports {Object} fr - The complete French translation object
 */

// Translation file for French

const fr = {
  '': '',
  resources: {
    uptimes: {
      name: 'Temps de fonctionnement |||| Temps de fonctionnement',
      fields: {
        machine_id: 'Machine',
        uptime: {
          timestamp: 'Date',
          hours: 'Heures',
        },
      },
      customFields: {
        uptime: 'Temps de fonctionnement',
      },
    },
    categories: {
      name: 'Catégorie |||| Catégories',
      fields: {
        code: 'N°',
        description: 'Description',
      },
    },
    comments: {
      placeholder: 'Ecrire un commentaire ici...',
      addComment: 'Ajouter un commentaire',
    },
    fixtures: {
      name: "Demande d'outillage |||| Demandes d'outillages",
      fields: {
        fxrNumber: "N° de demande d'outillage",
        u8Number: 'N° U8',
        applicationDate: 'Date de la demande',
        applicant_id: 'Demandeur',
        applicantApprovedBy_id: 'Demande approuvée par',
        purpose: 'Objectif',
        stECRNnumber: 'N° ST / ECRN',
        fixtureName: "Nom de l'outillage",
        fixtureDrawingNumber: 'N° de plan',
        partDrawingNumber: 'N° de plan pièce',
        quantityOfFixture: "Quantité d'outillages",
        productType: 'Type de produit',
        investmentNumber: "N° d'investissement",
        expectedDate: 'Date souhaitée',
        purchaseETA: "ETA d'achat",
        requirements: 'Exigences (ex: taille min, max)',
        fixtureValidationNumber: 'N° de validation QD',
        validationStatus: 'Statut de validation',
        supplier_id: 'Fournisseur',
        estimatedDeliveryDate: 'Date de livraison estimée',
        deliveryDate: 'Date de livraison',
        feasibility: 'Faisabilité',
        methodsEngineer_id: 'Personne en charge de la demande',
        methodsApproval_id: 'Approbation de la prise en charge',
        trackingNumber: 'N° de suivi',
        fxrCompleted: 'Demande d outillage terminée',
        methodsEngineerMissing: 'Travail non assigné',
        investmentNumberMissing: 'N° d investissement manquant',
        departmentMissing: 'Département manquant',
      },
      notifications: {
        fixtureCreated: 'Demande d outillage créée',
        fixtureUpdated: 'Demande d outillage mise à jour',
        fixtureCreationError:
          'Erreur lors de la création de la demande d outillage',
        fixtureUpdateError:
          'Erreur lors de la mise à jour de la demande d outillage',
      },
      customFields: {
        fxrCompleted: 'Afficher les demandes terminées',
        fxtNotCompleted: 'Afficher seulement les demandes non terminées',
        critical: 'Critique',
      },
      tabs: {
        fixtureRequestDetails: 'Détails de la demande',
        fixtureDetails: "Détails de l'outillage",
        comments: 'Commentaires',
      },
    },
    buildings: {
      name: 'Intervention Bâtiment |||| Interventions Bâtiments',
      fields: {
        applicationDate: 'Date de la demande',
        applicant_id: 'Demandeur',
        problemExplanation: 'Description de la demande',
        requirement: 'Exigences',
        reason: 'Raison',
        expectedDate: 'Date souhaitée',
        repairEngineer_id: 'Chargé de la réparation',
        engineeringOpinion: 'Avis du chargé de la réparation',
        estimatedRepairTime: 'Temps estimé de réparation',
        repairExplanation: 'Description de la réparation',
        engineeringRepairDate: 'Date de réparation',
        applicantValidationDate: 'Date de validation demandeur',
        interventionCompleted: 'Intervention terminée',
        remark: 'Remarque',
        requestNotCompleted: 'Demande non terminée',
      },
    },
    machines: {
      name: 'Machine |||| Liste des Machines',
      fields: {
        machineNumber: 'N° de Machine',
        qualityNumber: 'N° Qualité',
        designation: 'Désignation',
        designationCN: 'Désignation (chinois)',
        acquiredDate: "Date d'acquisition",
        manufacturingDate: 'Date de fabrication',
        model: 'Modèle',
        serialNumber: 'N° de série',
        costCenter: 'Centre de coût',
        purchasedPrice: "Prix d'achat",
        currency: 'Devise',
        category_id: 'Catégorie',
        parentMachine_id: 'Machine parente',
        location_id: 'Lieu',
        manufacturer_id: 'Fabricant',
        investmentNumber: 'N° Investissement',
        afaNumber: 'N° AFA',
        rfaNumber: 'N° RFA',
        dfaNumber: 'N° DFA',
        retiredDate: 'Date de retrait',
        comment: 'Commentaire',
        machineOnline: 'Machine en service',
      },
      customFields: {
        equipmentDFA: 'Machine mise au rebut',
        relatedMachines: 'Machines liées',
        info: 'Informations',
        calculatedDownTime: "Temps d'arrêt calculé (h)",
      },
    },
    profiles: {
      name: 'Profil |||| Profils',
      fields: {
        name: 'Nom',
        location_id: 'lieu',
        email: 'Email',
        password: 'Mot de passe',
        passwordConfirmation: 'Confirmation du mot de passe',
        isAdmin: 'Admin',
        isEngineer: 'Maintenance',
        user_id: 'Identifiant',
      },
      customFields: {
        r3Assigned: 'Interventions assignés',
        r3Created: 'Interventions demandées',
      },
    },
    locations: {
      name: 'Lieu |||| Lieux',
      fields: {
        name: 'Nom',
        owner_id: 'Responsable',
      },
    },
    manufacturers: {
      name: 'Fabricant |||| Fabricants',
      fields: {
        name: 'Nom',
        nameCN: 'Nom (chinois)',
      },
    },
    failurecodes: {
      name: 'Code de panne |||| Codes de panne',
      fields: {
        code: 'N° de panne',
        name: 'Type de panne',
      },
    },
    repaircodes: {
      name: 'Code de réparation |||| Codes de réparation',
      fields: {
        code: 'N° de réparation',
        name: 'Type de réparation',
      },
    },
    analysiscodes: {
      name: "Code d'analyse |||| Codes d'analyse",
      fields: {
        code: "N° d'analyse",
        name: "Code d'analyse",
      },
    },
    r3s: {
      name: 'R3 Réparation Machine |||| R3 Réparations Machines',
      fields: {
        r3Number: 'N° R3',
        r3Numbergte: 'N° R3 >=',
        r3Numberlte: 'N° R3 <=',
        machine_id: 'Machine',
        failureCode_id: 'Code de panne',
        repairCode_id: 'Code de réparation',
        analysisCode_id: "Code d'analyse",
        r3Date: 'Date R3',
        applicant_id: 'Demandeur',
        location_id: 'Lieu',
        machineStopped: 'Machine arrêtée?',
        repairEngineer_id: 'Chargé de la réparation',
        estimatedRepairTime: 'Temps de réparation estimé',
        maintenanceOilWaste: 'Huile usée?',
        maintenancePlasticAndMetalWaste: 'Plastique et métal usés?',
        maintenanceSpareParts: 'Pièces détachées?',
        failureExplanation: 'Description de la panne',
        repairExplanation: 'Description de la réparation',
        analysisExplanation: "Description de l'analyse",
        engineeringRepairDate: 'Date de réparation',
        applicantValidationDate: 'Date de validation demandeur',
        r3Completed: 'R3 terminé?',
        remark: 'Remarque',
        validation: 'Validation',
      },
      customFields: {
        relatedR3s: 'R3s associés',
        unfinishedR3s: 'R3s non terminés',
        engWIP: 'En cours de réparation',
        waitingValidation: 'En attente de validation',
        statusR3s: 'Statut',
        repairDuration: 'Durée de réparation',
      },
    },
  },
  myroot: {
    priority: {
      high: '🔴 Haute',
      medium: '🟡 Moyenne',
      low: '🟢 Basse',
    },
    myappbar: {
      myprofile: 'Mon Profil',
      myrepairs: "Mes demandes d'interventions",
      createR3: 'R3',
      createBuilding: 'Bâtiment',
    },
    units: {
      daysUnit: 'j',
      hoursUnit: 'h',
    },
    sideNotes: {
      notes: 'Note',
      noteSearchMachineNo:
        'La recherche par désignation de machine est sensible à la casse. Si vous ne trouvez pas la machine, essayez de la rechercher en majuscule ou en minuscule. Si vous ne trouvez toujours pas la machine, essayez de rechercher par N° de machine.',
      noteSearchMachineNo2:
        "Il est possible de rechercher par N° de machine ou par désignation de machine, choississez l'un des deux champs, l'autre sera automatiquement rempli.",
      noteR3Completed:
        "La demande est cloturée lorsque les dates de réparations sont renseignées à la fois par l'équipe maintenance et le demandeur",
      repairCompleted: 'Réparation terminée',
      repairNotCompleted: 'Réparation non terminée',
      fixtureNotCompleted: 'Outillage non terminée',
      validationPending: 'Réparation faite, Validation en attente du demandeur',
      machineStopped: 'Machine arrêtée',
      fixtureDelivered: 'Outillage livré',
    },
    form: {
      noteMultiline: 'Appuyez sur "Entrée" pour écrire sur plusieurs lignes',
      noteDrawingNumbers: 'Entrez un numéro de plan par ligne',
      STecrnNumber: 'Si pas de numéro, veuillez entrer XXX',
      investmentNumberCaption: 'Entrez "11" pour SHPROD-2024-11',
      trackingNumber:
        "Le numéro de suivi est mis à jour uniquement après l'enregistrement",
    },
  },
}

export default fr
