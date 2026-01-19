
import React, { useState } from 'react';
import { Pet } from '../types';
import { submitApplication, ApplicationData } from '../services/request';

interface ApplyFormProps {
  pet: Pet;
  onBack: () => void;
  onSuccess: () => void;
}

const ApplyForm: React.FC<ApplyFormProps> = ({ pet, onBack, onSuccess }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    applicant_name: '',
    applicant_phone: '',
    applicant_email: '',
    address: '',
    housing_type: 'apt',
    has_experience: true,
    reason: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const applicationData: ApplicationData = {
        pet_id: pet.id,
        ...formData,
      };

      await submitApplication(applicationData);
      setIsSubmitted(true);
      
      // 3秒后跳转到消息页面
      setTimeout(() => {
        onSuccess();
      }, 3000);
    } catch (error) {
      console.error('提交申请失败:', error);
      alert('提交失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="flex h-screen w-full flex-col items-center justify-center bg-white dark:bg-background-dark p-8 text-center animate-in fade-in duration-500">
        <div className="mb-6 flex size-24 items-center justify-center rounded-full bg-primary/20 text-primary">
          <span className="material-symbols-outlined text-[64px] animate-bounce">task_alt</span>
        </div>
        <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-2">申请已提交！</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-10 leading-relaxed">
          您的领养申请已成功发送给 {pet.owner?.name || '送养人'}。我们会尽快审核并与您取得联系，请留意消息通知。
        </p>
        <button 
          onClick={onBack}
          className="w-full h-14 bg-primary rounded-2xl flex items-center justify-center font-bold text-[#102213] shadow-lg shadow-primary/25 active:scale-95 transition-transform"
        >
          返回详情
        </button>
      </div>
    );
  }

  return (
    <div className="flex h-auto min-h-screen w-full flex-col overflow-x-hidden bg-background-light dark:bg-background-dark">
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center px-4 h-14 justify-between">
          <button onClick={onBack} className="flex size-10 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-900 dark:text-white">
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
          </button>
          <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">领养申请</h2>
        </div>
      </header>

      <main className="flex flex-col gap-6 p-4 pb-32">
        {/* Pet Summary Card */}
        <section className="bg-white dark:bg-[#1A2C1E] rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-800">
          <div className="text-xs font-semibold text-primary mb-3 uppercase tracking-wider">正在申请领养</div>
          <div className="flex items-center gap-4">
            <img src={pet.image} className="size-16 rounded-xl object-cover" />
            <div className="flex flex-col justify-center flex-1">
              <div className="flex items-center justify-between">
                <p className="text-lg font-bold dark:text-white">{pet.name}</p>
                <span className="material-symbols-outlined text-primary text-[20px]">{pet.gender}</span>
              </div>
              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mt-0.5">{pet.breed} • {pet.age} • 已绝育</p>
            </div>
          </div>
        </section>

        {/* Personal Info */}
        <section>
          <h3 className="text-gray-900 dark:text-gray-100 text-lg font-bold mb-3 px-1">个人信息</h3>
          <div className="bg-white dark:bg-[#1A2C1E] rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col gap-5">
            <label className="flex flex-col w-full">
              <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">您的姓名</p>
              <input 
                className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-background-dark h-12 px-4 text-base focus:outline-none focus:ring-2 focus:ring-primary/50 dark:text-white" 
                placeholder="请输入您的真实姓名" 
                type="text"
                value={formData.applicant_name}
                onChange={(e) => setFormData({ ...formData, applicant_name: e.target.value })}
                required
              />
            </label>
            <label className="flex flex-col w-full">
              <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">联系方式</p>
              <div className="relative">
                <input 
                  className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-background-dark h-12 px-4 text-base focus:outline-none focus:ring-2 focus:ring-primary/50 pl-11 dark:text-white" 
                  placeholder="138 0000 0000" 
                  type="tel"
                  value={formData.applicant_phone}
                  onChange={(e) => setFormData({ ...formData, applicant_phone: e.target.value })}
                  required
                />
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[20px]">phone_iphone</span>
              </div>
            </label>
          </div>
        </section>

        {/* Housing */}
        <section>
          <h3 className="text-gray-900 dark:text-gray-100 text-lg font-bold mb-3 px-1">居住环境</h3>
          <div className="bg-white dark:bg-[#1A2C1E] rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: '公寓', icon: 'apartment', id: 'apt', value: 'apt' },
                { label: '自有住房', icon: 'home', id: 'own', value: 'own' },
                { label: '其他', icon: 'other_houses', id: 'other', value: 'other' },
              ].map((h, i) => (
                <label key={h.id} className="cursor-pointer group">
                  <input 
                    checked={formData.housing_type === h.value} 
                    onChange={() => setFormData({ ...formData, housing_type: h.value })} 
                    className="peer sr-only" 
                    name="housing" 
                    type="radio" 
                  />
                  <div className="flex flex-col items-center justify-center p-3 rounded-xl border-2 border-transparent bg-gray-50 dark:bg-background-dark dark:border-gray-700 peer-checked:border-primary peer-checked:bg-primary/10 peer-checked:text-primary transition-all text-gray-600 dark:text-gray-400">
                    <span className="material-symbols-outlined mb-1 group-peer-checked:text-primary">{h.icon}</span>
                    <span className="text-xs font-semibold">{h.label}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </section>

        {/* Experience */}
        <section>
          <h3 className="text-gray-900 dark:text-gray-100 text-lg font-bold mb-3 px-1">养宠经验</h3>
          <div className="bg-white dark:bg-[#1A2C1E] rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
            <div className="flex gap-4">
              {['有经验', '无经验'].map((exp, idx) => (
                <label key={exp} className="flex-1 cursor-pointer">
                  <input 
                    checked={formData.has_experience === (idx === 0)} 
                    onChange={() => setFormData({ ...formData, has_experience: idx === 0 })} 
                    className="peer sr-only" 
                    name="exp" 
                    type="radio" 
                  />
                  <div className="flex items-center justify-center gap-2 p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-background-dark peer-checked:bg-primary peer-checked:border-primary peer-checked:text-[#102213] transition-all text-gray-600 dark:text-gray-400 h-12">
                    <span className="material-symbols-outlined text-[20px]">{idx === 0 ? 'check_circle' : 'cancel'}</span>
                    <span className="font-semibold text-sm">{exp}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </section>

        {/* Motivation */}
        <section>
          <h3 className="text-gray-900 dark:text-gray-100 text-lg font-bold mb-3 px-1">领养理由</h3>
          <div className="bg-white dark:bg-[#1A2C1E] rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
            <textarea 
              className="w-full min-h-[140px] resize-none rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-background-dark p-4 text-base focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all dark:text-white" 
              placeholder="请简述您的领养理由，以及为什么您是TA最好的选择..."
              value={formData.reason}
              onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
              required
            />
          </div>
        </section>

        <p className="text-xs text-center text-gray-400 dark:text-gray-600 px-4 mt-2">
          提交申请即表示您同意我们的 <a className="underline decoration-primary" href="#">领养协议</a> 和 <a className="underline decoration-primary" href="#">隐私政策</a>
        </p>
      </main>

      {/* Fixed Footer constrained to the container width */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-t border-gray-100 dark:border-gray-800 p-4 pb-8 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-40">
        <button 
          onClick={handleSubmit}
          disabled={loading}
          className="w-full h-14 bg-primary rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-primary/20 active:scale-[0.98] transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span className="text-[#102213] text-lg font-bold">{loading ? '提交中...' : '提交申请'}</span>
          <span className="material-symbols-outlined text-[#102213]">send</span>
        </button>
      </div>
    </div>
  );
};

export default ApplyForm;
