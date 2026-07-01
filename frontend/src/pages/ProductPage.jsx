import { Link, useNavigate, useParams } from "react-router";
import CommentSection from "../components/CommentSection";
import { useAuth } from "@clerk/react";
import { useDeleteProduct, useProduct } from "../hooks/useProducts";
import LoadingSpinner from "../components/LoadingSpinner";
import { ArrowLeftIcon } from "lucide-react";

function ProductPage() {
  const { id } = useParams();
  const { userId } = useAuth();
  const navigate = useNavigate();

  const { data: product, isLoading, error } = useProduct(id);
  const deleteProduct = useDeleteProduct();

  const handleDelete = () => { }

  if (isLoading) return <LoadingSpinner />

  if (error || !product) {
    return (
      <div className="card bg-base-300 max-w-md mx-auto">
        <div className="card-body items-center text-center">
          <h2 className="card-title text-error">상품을 찾을 수 없습니다.</h2>
          <Link to="/" className="btn btn-primary btn-sm">
            돌아가기
          </Link>
        </div>
      </div>
    )
  }

  const isOwner = userId === product.userId;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <Link to="/" className="btn btn-ghost btn-sm gap-1">
          <ArrowLeftIcon className="size-4" /> 뒤로가기
        </Link>
      </div>
    </div>
  );
}

export default ProductPage