import React, { useState } from 'react'
import { useNavigate } from 'react-router'
import { useCreateProduct } from '../hooks/useProducts';
import { ArrowLeftIcon, EthernetPort, FileTextIcon, ImageIcon, Link, SparklesIcon, TypeIcon } from 'lucide-react';

function CreatePage() {
  const navigate = useNavigate();
  const createProduct = useCreateProduct();
  const [formData, setFormData] = useState({ title: "", dsecription: "", imageUrl: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    createProduct.mutate(formData, {
      onSuccess: () => navigate("/")
    });
  };

  return (
    <div className='max-w-lg mx-auto'>
      <Link to="/" className='btn btn-ghost btn-sm gap-1 mb-4'>
        <ArrowLeftIcon className='size-4' /> 뒤로가기
      </Link>

      <div className='card bg-base-300'>
        <div className="card-body">
          <h1 className="card-title">
            <SparklesIcon className='size-5 text-primary' />
            새 상품
          </h1>

          <form onSubmit={handleSubmit} className='space-y-4 mt-4'>
            {/* TITLE INPUT */}
            <label className='input input-bordered flex items-center gap-2 bg-base-200'>
              <TypeIcon className='size-4 text-base-content/50' />
              <input
                type="text"
                placeholder='상품 제목'
                className='grow'
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </label>

            {/* IMAGE URL INPUT */}
            <label className='input input-bordered flex items-center gap-2 bg-base-200'>
              <ImageIcon className='size-4 text-base-content/50' />
              <input
                type='url'
                placeholder='이미지 URL'
                className='grow'
                value={formData.imageUrl}
                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                required
              />
            </label>

            {/* IMAGE PREVIEW */}
            {formData.imageUrl && (
              <div className="rounded-box overflow-hidden">
                <img
                  src={formData.imageUrl}
                  alt='preview'
                  className='w-full h-40 object-cover'
                  onError={(e) => (e.target.style.display = "none")}
                />
              </div>
            )}

            <div className="form-control">
              <div className="flex items-start gap-2 p-3 rounded-box bg-base-200 border border-base-300">
                <FileTextIcon className="size-4 text-base-content/50 mt-1" />
                <textarea
                  placeholder="Description"
                  className="grow bg-transparent resize-none focus:outline-none min-h-24"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                />
              </div>
            </div>

            {createProduct.isError && (
              <div role='alert' className='alert alert-error alert-sm'>
                <span>생성에 실패했습니다. 다시 시도해주세요.</span>
              </div>
            )}

            <button type='submit' className='btn btn-primary w-full' disabled={createProduct.isPending}>
              {createProduct.isPending ? (
                <span className='loading loading-spinner' />
              ) : (
                "상품 생성"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default CreatePage