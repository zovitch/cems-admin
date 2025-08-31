/**
 * @fileoverview Chinese (CN) localization file for the CEMS Admin application
 *
 * This file contains all text translations for the Chinese language version of the application.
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
 * @module locales/cn
 * @exports {Object} cn - The complete Chinese translation object
 */
// Translation file for Chinese

const cn = {
  '': '',
  resources: {
    uptimes: {
      name: '运行时间 |||| 运行时间',
      fields: {
        machine_id: '设备名称',
        uptime: {
          timestamp: '时间戳',
          hours: '小时',
        },
      },
      customFields: {
        uptime: '运行时间',
      },
    },
    categories: {
      name: '类别 |||| 类别',
      fields: {
        code: '号',
        description: '类别的描述',
      },
    },
    comments: {
      placeholder: '在此输入评论-添加评论...',
      addComment: '添加评论',
    },
    fixtures: {
      name: '工装请求 |||| 工装请求',
      fields: {
        fxrNumber: '工装请求编号',
        u8Number: 'U8编号',
        applicationDate: '申请日期',
        applicant_id: '申请人',
        applicantApprovedBy_id: '申请人批准',
        purpose: '目的',
        stECRNnumber: 'ST / ECRN编号',
        fixtureName: '工装名称',
        fixtureDrawingNumber: '图纸编号',
        partDrawingNumber: '零件图纸编号',
        quantityOfFixture: '工装数量',
        productType: '产品类型',
        investmentNumber: '投资编号',
        expectedDate: '预计日期',
        purchaseETA: '购买ETA',
        requirements: '要求 (例如: 最小, 最大尺寸)',
        fixtureValidationNumber: 'QD工装验证编号',
        validationStatus: '验证状态',
        supplier_id: '供应商',
        estimatedDeliveryDate: '预计交货日期',
        deliveryDate: '交货日期',
        feasibility: '可行性',
        methodsEngineer_id: '负责请求的人',
        methodsApproval_id: '工作批准',
        trackingNumber: '跟踪编号',
        fxrCompleted: '工装请求完成',
        methodsEngineerMissing: '未分配给任何人的工作',
        investmentNumberMissing: '缺少投资编号',
        departmentMissing: '缺少部门',

        quantityOfFixtureValidation1: '工装测试数量 (步骤1)',
        quantityOfFixtureValidation2: '工装测试数量 (步骤2)',
        quantityOfSampleTestedValidation1: '样品测试数量 (步骤1)',
        quantityOfSampleTestedValidation2: '样品测试数量 (步骤2)',
        quantityOfFixtureValidation3: '工装测试数量 (步骤3)',
        quantityOfSampleTestedValidation3: '样品测试数量 (步骤3)',
        fixtureMaterial: '工装材料',
        safetyAndHandlingValidated1: '安全与处理验证 (步骤1)',
        safetyAndHandlingValidated2: '安全与处理验证 (步骤2)',
        safetyAndHandlingComments1: '安全与处理评论 (步骤1)',
        safetyAndHandlingComments2: '安全与处理评论 (步骤2)',
        keySizeCriticalParameters: '关键尺寸或参数',
        validation1Engineer_id: '验证1工程师',
        validation1Date: '验证1日期',
        workerTrainingRequired: '是否需要培训工人使用此工装？',
        workerTrainingDetails: '工人培训详情',
        workingInstructionRequired: '是否需要更新或创建工作说明？',
        workingInstructionDetails: '工作说明详情',
        productOutputSatisfactory1: '产品输出是否令人满意？ (步骤1)',
        productOutputSatisfactory2: '产品输出是否令人满意？ (步骤2)',
        productOutputComments1: '产品输出评论 (步骤1)',
        productOutputComments2: '产品输出评论 (步骤2)',
        validation1Comments: '验证1评论',
        productionFeedback2: '生产反馈',
        productionTrainingFullfilled: '生产团队已接受培训，且说明书可用？',
        productionTrainingDetails: '生产培训详情',
        stockInformation: '现有工装库存信息',
        stockInformationAndNextAction: '下一步行动',
        validation2ProductionFeedback_id: '生产批准',
        productionFeedback2Date: '批准日期',
        validation2Engineer_id: '验证2工程师',
        validation2Comments: '验证2评论',
        validation2Date: '验证2日期',
        validation2Approved: '验证2批准',
        productionValidation3Date: '生产批准日期',
        validation3Production_id: '生产批准',
        productionValidation3: '生产评论',
      },
      notifications: {
        fixtureCreated: '工装请求已创建',
        fixtureUpdated: '工装请求已更新',
        fixtureCreationError: '创建工装请求时出错',
        fixtureUpdateError: '更新工装请求时出错',
      },
      customFields: {
        fxrCompleted: '显示已完成的工装',
        fxtNotCompleted: '仅显示未完成的工装',
        critical: '对当前生产很关键',
      },
      tabs: {
        fixtureRequestDetails: '请求详细信息',
        fixtureDetails: '工装详细信息',
        comments: '评论',
        validation1: '原型验证 (Step1)',
        validation2: '预生产验证 (Step2)',
        validation3: '批量生产验证 (Step3)',
      },
    },
    buildings: {
      name: '建筑请求 |||| 建筑请求',
      fields: {
        applicationDate: '请求日期',
        applicant_id: '申请人',
        problemExplanation: '故障说明',
        requirement: '技术 要求',
        reason: '申请原因',
        expectedDate: '希望完成日期',
        repairEngineer_id: '维修工程师',
        engineeringOpinion: '工程部门的意见',
        estimatedRepairTime: '项目总计用时',
        repairExplanation: '修理说明',
        engineeringRepairDate: '工程师维修日期',
        applicantValidationDate: '申请人确认日期',
        interventionCompleted: '干预完成',
        remark: '备注',
        requestNotCompleted: '请求未完成',
      },
    },
    machines: {
      name: '设备名称 |||| 设备名称',
      fields: {
        machineNumber: '设备编号',
        qualityNumber: '质量编号',
        designation: '名称 (英文)',
        designationCN: '名称',
        acquiredDate: '获得日期',
        manufacturingDate: '制造日期',
        model: '型号',
        serialNumber: '序列号',
        costCenter: '成本中心',
        purchasedPrice: '购买价格',
        currency: '货币',
        category_id: '类别',
        parentMachine_id: '母机',
        location_id: '位置',
        manufacturer_id: '制造商',
        investmentNumber: '预算号',
        afaNumber: 'AFA编号',
        rfaNumber: 'RFA编号',
        dfaNumber: 'DFA编号',
        retiredDate: '报废日期',
        comment: '评论',
        machineOnline: '设备在线',
      },
      customFields: {
        equipmentDFA: '设备报废',
        relatedMachines: '相关设备',
        info: '信息',
        calculatedDownTime: '计算停机时间 (小时)',
      },
    },
    profiles: {
      name: '配置文件 |||| 配置文件',
      fields: {
        name: '名称',
        location_id: '位置',
        email: '电子邮件',
        password: '密码',
        passwordConfirmation: '密码确认',
        isAdmin: '管理员',
        isEngineer: '维修工程师',
        isMethods: 'Methods',
        isActive: 'Active User',
        user_id: '用户名',
      },
      customFields: {
        r3Assigned: 'R3分配',
        r3Created: 'R3创建',
      },
    },
    locations: {
      name: '位置 |||| 位置',
      fields: {
        name: '名称',
        owner_id: '所有者',
      },
    },
    manufacturers: {
      name: '制造商 |||| 制造商',
      fields: {
        name: '制造商名称 (英文)',
        nameCN: '制造商名称',
      },
    },
    failurecodes: {
      name: '故障代码 |||| 故障代码',
      fields: {
        code: '代码',
        name: '故障代码描述',
      },
    },
    repaircodes: {
      name: '修理代码 |||| 修理代码',
      fields: {
        code: '代码',
        name: '修理代码描述',
      },
    },
    analysiscodes: {
      name: '分析代码 |||| 分析代码',
      fields: {
        code: '代码',
        name: '分析代码描述',
      },
    },
    r3s: {
      name: 'R3 |||| R3s',
      fields: {
        r3Number: 'R3编号',
        r3Numbergte: 'R3编号 >=',
        r3Numberlte: 'R3编号 <=',
        machine_id: '机器',
        failureCode_id: '故障代码',
        repairCode_id: '修理代码',
        analysisCode_id: '分析代码',
        r3Date: 'R3日期',
        applicant_id: '申请人',
        location_id: '位置',
        machineStopped: '设备停机？',
        repairEngineer_id: '修理工程师',
        estimatedRepairTime: '预计修理时间',
        maintenanceOilWaste: '维修废弃机油',
        maintenancePlasticAndMetalWaste: '维修废弃塑料和金属物',
        maintenanceSpareParts: '维修备件',
        failureExplanation: '故障说明',
        repairExplanation: '修理说明',
        analysisExplanation: '分析说明',
        engineeringRepairDate: '工程师修理日期',
        applicantValidationDate: '申请人确认日期',
        r3Completed: 'R3完成？',
        remark: '备注',
        validation: '验证',
      },
      customFields: {
        relatedR3s: '相关的R3',
        unfinishedR3s: '未完成的R3',
        engWIP: '工程师WIP',
        waitingValidation: '等待验证',
        statusR3s: '状态',
        repairDuration: '修理持续时间',
      },
    },
  },
  myroot: {
    priority: {
      high: '🔴 高',
      medium: '🟡 中',
      low: '🟢 低',
    },
    myappbar: {
      myprofile: '我的个人资料',
      myrepairs: '我的修理',
      createR3: 'R3',
      createBuilding: '建筑请求',
    },
    units: {
      daysUnit: '天',
      hoursUnit: '小时',
    },
    sideNotes: {
      notes: '注意',
      noteSearchMachineNo:
        '搜索机器编号是区分大小写的，您也可以尝试搜索机器编号',
      noteSearchMachineNo2:
        '您可以通过机器编号或机器名称搜索，选择适合您的搜索方式，另一个搜索框将自动填充',
      noteR3Completed:
        'R3已完成，您可以在“我的修理”中查看它。如果您想重新打开它，请点击“重新打开”按钮。',
      repairCompleted: '维修已完成',
      repairNotCompleted: '修理已未完成',
      validationPending: '等待验证',
      machineStopped: '设备停机',
      fixtureDelivered: '工装已交付',
    },
    form: {
      noteMultiline: '按Enter键创建新行',
      noteDrawingNumbers: '请在每行中输入一个图纸编号',
      STecrnNumber: '如果没有编号，请输入XXX',
      investmentNumberCaption: "输入'11'以获取SHPROD-2024-11",
      trackingNumber: '跟踪编号仅在保存后更新',
    },
  },
}

export default cn
