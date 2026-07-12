function ComplexityCard({ title, value, icon }) {

    return (

        <div className="border border-slate-200 rounded-xl p-5 bg-white">

            <div className="flex items-center gap-2 mb-4">

                {icon}

                <h3 className="font-semibold text-lg">

                    {title}

                </h3>

            </div>

            <p className="font-semibold text-slate-700">

                {value}

            </p>

        </div>

    );

}

export default ComplexityCard;