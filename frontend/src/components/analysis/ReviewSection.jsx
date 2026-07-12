function ReviewSection({
    icon,
    title,
    action,
    children
}) {

    return (

        <div className="border border-slate-200 rounded-xl p-5 bg-white">

            <div className="flex justify-between items-center mb-4">

                <div className="flex items-center gap-2">

                    {icon}

                    <h3 className="text-lg font-semibold text-slate-800">

                        {title}

                    </h3>

                </div>

                {action}

            </div>

            {children}

        </div>

    );

}

export default ReviewSection;