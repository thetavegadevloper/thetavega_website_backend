const CAREER_STATES = ['NEW','UNDER_REVIEW','SHORTLISTED','REJECTED','HIRED'];
const LEAD_STATES = ['new','qualified','quotation','order','closed_lost'];
function makeStatusHandler(model, field, states, activeOnly = false) {
  return async (req,res) => {
    const id = req.params.id;
    const status = req.body?.[field];
    if (!/^[a-f0-9]{24}$/i.test(id || '') || !states.includes(status)) {
      return res.status(400).json({success:false,message:'Invalid record ID or status'});
    }
    const filter = {_id:id, ...(activeOnly ? {is_active:true} : {})};
    const changes = {[field]:status, ...(field==='lead_status'?{lead_status_updated_at:new Date()}: {})};
    try {
      const record = await model.findOneAndUpdate(filter, {$set:changes}, {new:true,runValidators:true});
      if (!record) return res.status(404).json({success:false,message:'Record not found'});
      return res.status(200).json({success:true,data:{id:record._id,[field]:record[field]}});
    } catch (error) {
      console.error('Portal status update failed:', error.name);
      return res.status(500).json({success:false,message:'Unable to update status'});
    }
  };
}
module.exports={CAREER_STATES, LEAD_STATES, makeStatusHandler};
