import Log from "../models/Log.js";

export const createLog = async (req, res) => {
  try {
    const { id } = req.params; 
    const { event, value } = req.body;

    if (!event || value === undefined) {
      return res.status(400).json({ success: false, message: "Event and value are required" });
    }

    const newLog = new Log({
      device_id: id,
      event,
      value,
      timestamp: new Date(),
    });

    await newLog.save();

    res.status(201).json({ success: true, log: newLog });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getLogs = async (req, res) => {
  try {
    const { id } = req.params;
    const limit = parseInt(req.query.limit) || 10;

    const logs = await Log.find({ device_id: id })
      .sort({ timestamp: -1 })
      .limit(limit);

    res.json({ success: true, logs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


export const getUsage = async (req, res) => {
  try {
    const { id } = req.params;
    const range = req.query.range || "24h";

    
    let hours = 24;
    if (range.endsWith("h")) {
      hours = parseInt(range.replace("h", ""));
    }
    const cutoff = new Date(Date.now() - hours * 60 * 60 * 1000);

    
    const recentLogs = await Log.find({
      device_id: id,
      timestamp: { $gte: cutoff },
    });
    const allLogs = await Log.find({ device_id: id });

    const totalUnitsLastNHours = recentLogs.reduce((sum, log) => sum + Number(log.value), 0);
    const totalUnitsLifetime = allLogs.reduce((sum, log) => sum + Number(log.value), 0);

    res.json({
      success: true,
      device_id: id,
      total_units_last_24h: totalUnitsLastNHours,
      total_units_lifetime: totalUnitsLifetime,
      log_count: allLogs.length,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
