/**
 * @fileoverview English (EN) localization file for the CEMS Admin application
 *
 * This file contains all text translations for the English language version of the application.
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
 * @module locales/en
 * @exports {Object} en - The complete English translation object
 */

// Translation file for English

const en = {
  '': '',
  resources: {
    uptimes: {
      name: 'Uptime |||| Uptimes',
      fields: {
        machine_id: 'Machine',
        uptime: {
          timestamp: 'Timestamp',
          hours: 'Hours',
        },
      },
      customFields: {
        uptime: 'Uptime',
      },
    },
    categories: {
      name: 'Category |||| Categories',
      fields: {
        code: 'Number',
        description: 'Description',
      },
    },
    comments: {
      placeholder: 'Add a comment here...',
      addComment: 'Add Comment',
    },
    fixtures: {
      name: 'Fixture Request |||| Fixture Requests',
      fields: {
        fxrNumber: 'Fixture Request Number',
        u8Number: 'U8 Number',
        applicationDate: 'Date of Application',
        applicant_id: 'Applicant',
        applicantApprovedBy_id: 'Application Approved By',
        purpose: 'Purpose',
        stECRNnumber: 'ST / ECRN Number',
        fixtureName: 'Fixture Name',
        fixtureDrawingNumber: 'Drawing Number',
        partDrawingNumber: 'Part Drawing Number',
        quantityOfFixture: 'Quantity of Fixtures',
        productType: 'Product Type',
        investmentNumber: 'Investment Number',
        expectedDate: 'Expected Date',
        purchaseETA: 'Purchase ETA',
        requirements: 'Requirements (ex: min, max size)',
        fixtureValidationNumber: 'QD Fixture Validation Number',
        validationStatus: 'Validation Status',
        supplier_id: 'Supplier',
        estimatedDeliveryDate: 'Estimated Delivery Date',
        deliveryDate: 'Delivery Date',
        feasibility: 'Feasibility',
        methodsEngineer_id: 'Person in Charge of Request',
        methodsApproval_id: 'Work Approval',
        trackingNumber: 'Tracking Number',
        fxrCompleted: 'Fixture Request Completed',
        methodsEngineerMissing: 'Work Not Assgined to Anyone',
        investmentNumberMissing: 'Investment Number Missing',
        departmentMissing: 'Department Missing',

        quantityOfFixtureValidation1: 'Quantity of Fixture Tested (Step 1)',
        quantityOfFixtureValidation2: 'Quantity of Fixture Tested (Step 2)',
        quantityOfSampleTestedValidation1: 'Quantity of Sample Tested (Step 1)',
        quantityOfSampleTestedValidation2: 'Quantity of Sample Tested (Step 2)',
        quantityOfFixtureValidation3: 'Quantity of Fixture Tested (Step 3)',
        quantityOfSampleTestedValidation3: 'Quantity of Sample Tested (Step 3)',
        fixtureMaterial: 'Fixture Material',
        safetyAndHandlingValidated1: 'Safety and Handling Validated (Step 1)',
        safetyAndHandlingValidated2: 'Safety and Handling Validated (Step 2)',
        safetyAndHandlingComments1: 'Safety and Handling Comments (Step 1)',
        safetyAndHandlingComments2: 'Safety and Handling Comments (Step 2)',
        keySizeCriticalParameters: 'Key Size or Critical Parameters',
        validation1Engineer_id: 'Validation 1 Engineer',
        validation1Date: 'Validation 1 Date',
        workerTrainingRequired:
          'Will we need to teach the worker to use this fixture?',
        workerTrainingDetails: 'Worker Training Details',
        workingInstructionRequired:
          'Will we need to update or create a working instruction?',
        workingInstructionDetails: 'Working Instruction Details',
        productOutputSatisfactory1:
          'Is the result of the product (output) using the fixture satisfactory? (Step 1)',
        productOutputSatisfactory2:
          'Is the result of the product (output) satisfactory? (Step 2)',
        productOutputComments1: 'Product Output Comments (Step 1)',
        productOutputComments2: 'Product Output Comments (Step 2)',
        validation1Comments: 'Validation 1 Comments',
        productionFeedback2: 'Production Feedback',
        productionTrainingFullfilled:
          'Production Team has been Trained and Instructions are available?',
        productionTrainingDetails: 'Production Training Details',
        stockInformation: 'Stock Information of Existing Fixtures',
        stockInformationAndNextAction: 'Next Action(s)',
        validation2ProductionFeedback_id: 'Production Approval By',
        productionFeedback2Date: 'Approved Date',
        validation2Engineer_id: 'Validation 2 Engineer',
        validation2Comments: 'Validation 2 Comments',
        validation2Date: 'Validation 2 Date',
        validation2Approved: 'Validation 2 Approved',
        productionValidation3Date: 'Production Approval Date',
        validation3Production_id: 'Production Approval By',
        productionValidation3: 'Production Comments',
      },
      notifications: {
        fixtureCreated: 'Fixture Request created',
        fixtureUpdated: 'Fixture Request updated',
        fixtureCreationError: 'Error creating Fixture Request',
        fixtureUpdateError: 'Error updating Fixture Request',
      },
      customFields: {
        fxrCompleted: 'Show Fixture Completed',
        fxtNotCompleted: 'Show only Fixture not Completed',
        critical: 'Critical',
      },
      tabs: {
        fixtureRequestDetails: 'Request Details',
        fixtureDetails: 'Fixture Details',
        comments: 'Comments',
        validation1: 'Prototype Validation (Step 1)',
        validation2: 'Pre-series Validation (Step 2)',
        validation3: 'Mass Production Validation (Step 3)',
      },
    },
    buildings: {
      name: 'Building Request |||| Building Requests',
      fields: {
        applicationDate: 'Request Date',
        applicant_id: 'Applicant',
        problemExplanation: 'Request Description',
        requirement: 'Requirements',
        reason: 'Reason',
        expectedDate: 'Expected Date',
        repairEngineer_id: 'Maintenance Engineer',
        engineeringOpinion: 'Maintenance Opinion',
        estimatedRepairTime: 'Estimated repair time',
        repairExplanation: 'Repair Description',
        engineeringRepairDate: 'Repair Date',
        applicantValidationDate: 'Applicant validation date',
        interventionCompleted: 'Intervention completed',
        remark: 'Remark',
        requestNotCompleted: 'Request not completed',
      },
    },
    machines: {
      name: 'Machine |||| Machines',
      fields: {
        machineNumber: 'Machine Number',
        qualityNumber: 'Quality Number',
        designation: 'Designation',
        designationCN: 'Designation (Chinese)',
        acquiredDate: 'Acquired Date',
        manufacturingDate: 'Manufacturing Date',
        model: 'Model',
        serialNumber: 'Serial Number',
        costCenter: 'Cost Center',
        purchasedPrice: 'Purchased Price',
        currency: 'Currency',
        category_id: 'Category',
        parentMachine_id: 'Parent Machine',
        location_id: 'Location',
        manufacturer_id: 'Manufacturer',
        investmentNumber: 'Investment Number',
        afaNumber: 'AFA Number',
        rfaNumber: 'RFA Number',
        dfaNumber: 'DFA Number',
        retiredDate: 'Retired Date',
        comment: 'Comment',
        machineOnline: 'Machine Online',
      },
      customFields: {
        equipmentDFA: 'Equipment no longer in use',
        relatedMachines: 'Related Machines',
        info: 'Info',
        calculatedDownTime: 'Calculated Down Time (h)',
      },
    },
    profiles: {
      name: 'Profile |||| Profiles',
      fields: {
        name: 'Name',
        location_id: 'Location',
        email: 'Email',
        password: 'Password',
        passwordConfirmation: 'Password Confirmation',
        isAdmin: 'Admin',
        isEngineer: 'Maintenance',
        isMethods: 'Methods',
        isActive: 'Active User',
        user_id: 'Username',
      },
      customFields: {
        r3Assigned: 'Assigned requests',
        r3Created: 'Created requests',
      },
    },
    locations: {
      name: 'Location |||| Locations',
      fields: {
        name: 'Name',
        owner_id: 'Owner',
      },
    },
    manufacturers: {
      name: 'Manufacturer |||| Manufacturers',
      fields: {
        name: 'Name',
        nameCN: 'Name (Chinese)',
      },
    },
    failurecodes: {
      name: 'Failure Code |||| Failure Codes',
      fields: {
        code: 'Code',
        name: 'Failure Type',
      },
    },
    repaircodes: {
      name: 'Repair Code |||| Repair Codes',
      fields: {
        code: 'Code',
        name: 'Repair Type',
      },
    },
    analysiscodes: {
      name: 'Analysis Code |||| Analysis Codes',
      fields: {
        code: 'Code',
        name: 'Analysis Code',
      },
    },
    r3s: {
      name: 'R3 |||| R3s',
      fields: {
        r3Number: 'R3 Number',
        r3Numbergte: 'R3 Number >=',
        r3Numberlte: 'R3 Number <=',
        machine_id: 'Machine',
        failureCode_id: 'Failure Code',
        repairCode_id: 'Repair Code',
        analysisCode_id: 'Analysis Code',
        r3Date: 'Date',
        applicant_id: 'Applicant',
        location_id: 'Location',
        machineStopped: 'Machine Stopped?',
        repairEngineer_id: 'Repair Engineer',
        estimatedRepairTime: 'Estimated Repair Time',
        maintenanceOilWaste: 'Maintenance Oil Waste?',
        maintenancePlasticAndMetalWaste: 'Maintenance Plastic And Metal Waste?',
        maintenanceSpareParts: 'Maintenance Spare Parts?',
        failureExplanation: 'Failure Explanation',
        repairExplanation: 'Repair Explanation',
        analysisExplanation: 'Analysis Explanation',
        engineeringRepairDate: 'Engineering Repair Date',
        applicantValidationDate: 'Applicant Validation Date',
        r3Completed: 'R3 Completed?',
        remark: 'Remark',
        validation: 'Validation',
      },
      customFields: {
        relatedR3s: 'Related R3s',
        unfinishedR3s: 'Unfinished R3s',
        engWIP: 'Engineering WIP',
        waitingValidation: 'Waiting Validation',
        statusR3s: 'Status',
        repairDuration: 'Repair Duration',
      },
    },
  },
  myroot: {
    priority: {
      high: '🔴 High',
      medium: '🟡 Medium',
      low: '🟢 Low',
    },
    myappbar: {
      myprofile: 'My Profile',
      myrepairs: 'My Repairs Requests',
      createR3: 'R3',
      createBuilding: 'Building',
    },
    units: {
      daysUnit: 'd',
      hoursUnit: 'h',
    },
    sideNotes: {
      notes: 'Note',
      noteSearchMachineNo:
        'Searching by Machine Designation is case-sensitive, you can also try to search by Machine Number',
      noteSearchMachineNo2:
        'It is possible to search by Machine Number or by Machine Designation, choose the one that suits you best, the other one will be automatically filled in',
      noteR3Completed:
        'The request is completed, once both repair date and applicant validation date are filled in.',
      repairCompleted: 'Repair Completed',
      repairNotCompleted: 'Repair not Completed',
      fixtureNotCompleted: 'Fixture not Completed',
      validationPending: 'Validation Pending',
      machineStopped: 'Machine Stopped',
      fixtureDelivered: 'Fixture Delivered',
    },
    form: {
      noteMultiline: 'Press Enter to create a new line',
      noteDrawingNumbers: 'Add one or more fixture number(s) above',
      STecrnNumber: 'if no Number, please enter XXX',
      investmentNumberCaption: "Type '11' for SHPROD-2024-11",
      trackingNumber: 'The Tracking Number is updated only after saving',
    },
  },
}

export default en
