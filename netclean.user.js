// ==UserScript==
// @name         全网净化大师 NetClean — 广告过滤 + 划词搜索 + 搜索美化
// @namespace    https://github.com/bigoceans
// @version      3.0.0
// @author       bigoceans
// @description  全站广告/弹窗屏蔽（百度/Google/Bing/360/知乎/微博/B站/优酷/腾讯视频/微信公号/YouTube 等 21 个站点）+ 搜索结果卡片式美化、关键词网址过滤、干净复制、暗黑护眼模式 + 视频倍速、B站画质解锁、YouTube 旋转/翻转/填充、linux.do 社区增强（楼层号 / 新标签 / 分享）+ 划词搜索（多引擎 + 划词翻译，默认开启）。支持配置导入/导出/WebDAV 同步、零数据外传；详细隐私声明与功能说明见主页 README。
// @icon64       data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAMAAADDpiTIAAADAFBMVEVHcExbov8VbfI9i/oVbvIUa/Epe/UMX+Vaov9Omv8cev4QZuwaef5sr/89jf5Ml/9Wnv9Vnv9xsv9sr/9hp/9tsP////8Tb/YSbvUTcPcSbfQSbPMPZesPZuwOZOoQZ+0Ra/IQaO4Vdv4Vdf0Qae8OYugRavEkgf8hf/8aev8cfP8eff8XeP8Wd/8RavAUcfgOY+kNYOYohP8Ucvkxiv8Ra/ERafArhv8phf9Omv8VdPwZef8Uc/olgv9nq/9KmP8igP9Lmv8RbPJqrf9co/8QaO9Zov8uiP9hp/9epf8sh/9hpv8gfv9Snv8Uc/tFlf8MX+VGl/8jgP89kf9Unf9VoP8VdPsvif9RnP9Jmf9prP8NYedFlv8ng/8be/9Bkf9ZoP8TcPgce/8Ucvo5j/8SbfNbpP8Ucfk7kP9cov9ur/9Nm/84i/86jf9Dkv9Vn/9mqf81iv8ffv8/kP9jqf9iqP8hd/YQZ+4NYeZepv83jv9lqP8+kv9DlP9lqv82jf9Zof9FlP80jP9Tn/9Kl/9Clf9Unv9Pm/9Jlv9MmP8adfpvsP8mg/9Mmf8kevkZdPhOnP8yiP9Hlv9hpf8mffk9jv9Dk/9Rnf9Xof9Zo/8mgv8TbvQecvEYef8+j/8xh/8gdfMcdfYTcfhxsf8/k/9Il/9fpP9Vof9Omf84jP8xhfxPnf8ZcvU8j/9TnP8hevtsrv8OY+hWnv87jv8jePc1iP0vg/xAkv8vhv9Rm/87jP4pf/pBk/8abe5dpP8Wb/Qvhf8pgv9AlP9jp/8jfv4dd/lYn/9Fk/9bof8kfPwshP8MXuQzif8def1urv8gefkXcfYcb+9zsv8bd/w2if8tgvwPZu0Tb/c5ivwqg/9Sm/9HlP8yhv0mfvsngP0qgfwlf/5Xn/9epP9oqv9Hlf8gfP1BkP8Xd/9nqv9pq/9Ilf8qgPsYa+wshf8ZbO0XautMl/9Klf4ugfoWaeouh/+uz/0VaOqbxP3R5P6/2f6Juf3f7P/3+v/r8/8Sa/Fal/SEBwF6AAAAFnRSTlMAcGQviKwc2JVN5EnIt8DqudPs0erdo6c8AwAALSRJREFUeAHs1c1rU9vXwPEe83tK8kD67h/TiSIWsRSRy1WoF8GM5NaX1su1A5FKiyVNKAUfJa1OOpH26VUsUgnSIE6EmpEDuYNgnbRKqR21/8Fvn5ecvdd+WWef9CQ5Sff3EMj8s/ZaHQ2pM2VZyXS6/3RfX9/Lr04vQfNIt0BfFJ0X+gP0C+kHbX9//x7oIdIn0AjoGdKqvKGhoXJ5YKC3t6cnaVmpzsbY1LkEgT89/1UoYv/z7eG/ujpWLo+NjZFfeWy13EsGIdFswePYp/u/KjL+Mn/SGIyMQ7m3FacgZaX79PAF/1tIQP0tJi73P+P0A3ZPnb445r+qbIiL13ebLmcGelpoCDoRfIn/vPHH/e22Mpnp7h6rs9m2wSWsfgTf+NfmXy5nyFfeKvfGexF0Bukb/9r9MxkyAGQT9MZ2D1hpHfN5JATc6bwqubir/kNo309fnHaRVJs4j46JM01PT2dgPVazrcUSyT6tN18P/z9OmH9ma6s7Ga9TkEpr7vz6+7P8vyT8beFv15NqtrofdvmNf538Sb3xuARWH2qu9g8SJ7110xZ3lj4Nqt/DxDF/TJxteBhTH0OC6ApvoY2t7uaPQAh+4x+t/9bOzs5Gk0cgDH+s/B+2if/GTjO3gHUa4qP8LeOP8cfO36m3OSOQSgc8/Xkkpb8gHuwviDvq95BCiCP8q4qGxPTFUf8N2BWv9W89qcb7J7/G2H+/ef6B/JH7OzOQbDA/d/yNf3P9Sd2NvAMJsP2NfxP8Of4rVzau9CQa9vznbXQZu8JfKe6iMwWLs+o0W73ao0eYONPk5KQHf9EtlPguTf/g+007YeIb6rJZiL/u9O1bY5aA+/wx/Tr7nzH+Mn+7RiwB9/ob/zj6r693130JpGVHHwO/JfrricN4cffWu9V08QVxlf8wCaqjN17pj4Mz7ezs8OZqcb5vybryJ/qP5//F+NfZf3Ott45nwHoZpf954x+5v1PdzkDya3z89xvtv9sy/ptrdToD6ZeyMP8vXm8lofy/fv0SXjyrvv+omqa4p05Tidut+u0KYf6seLmcQfKovTBvPpl4tc1qaz114E/0N8z/F/D/YfxD+m+une1NRO2f6ouhP8b/EOFvc397BLpT0fpbL1vM/9OJ9t/cHFyz6uKPicNCXHzQGRBUR198tUk7Th0TJw3T9MX9LthNg0Rxqr6hKpvNhhGH6oOgNbsIJyBp/FvPP3+YNP4S/pj6Z0X/9WP5k6KagLbyf4b477aX/1o+F8kEaPl/QcQxfyj+48cPiM7kut/3guqfqslevNTfFV8lqcARfj1xqk6D6ig42+joKKa+piwfwQTE3n+y4f66/E33X8sfHXsCjH/N/jvN98/nD485AZbxb77/t9r984cH1rH851/KxGFvEX9MHAbV7/kJF99Rp10EycVd9FU3ir770Q8RHyuXy9OqeH/KPTExgYmj/t+YZOgq/jzo0C13jAlIzQfz19f/vvE/pv9hLpeq1T/RZ/xr9t+IiT+pO1HjAPQfb/0b/1r4o/ef/dlbm39axo+KI/x/COL7UJ12HwTVP31Si3P+w2wQHRP3uuCGi2+x6PbW96vKZ52U4qOjo9/4KPrc3FxN4p477aCrFv9klP5njH/z/HO5o2R4fys+/pON9r/QZv5kAqyw/olbdfPfb0P/iXj7546OEiEHoP+WGOaPvngQBL8Heug3Kcbq8/7PSFR8ddfvI5/KP0jc76odVN9gQsRddCZBHRHX8GfF/Y68esP5J2Pnj/Fz/rvGX/DfHk+G8bduzbeQ/zPjH+R/dHCwben7J/oivPiIuB09+CHFoTpNT5y99UEX3xP31ZkDLyT6C+KIetiLL4rDDpgWuzu1ByBt/NvO/+Bgpkv/ADTK/37U/rut4L/ZFP/tbd0jkPjSJv76/CfDf/sooXsA3mL+mDjskczfE3/48KFSHPF/wInbKcRFfx3wTGZra2sHojMFiVN1ztpvjoSALyws5JFmQUHiXEddmgcgtv4PmuyP8cfff3t7RucIDLw1/i3ofxDsPzMz3h3sn3x7y/g3zz8fib+c3y4Z5J/ixZX+euKMOm0ShFz8kWfPhpV9BIniFH1a0XOSB3/VDaqj4kxLS0ujIKiuBq++ej8IfkjSW/ign1D9M9P4+0TAAKTPG//29ScT0IX7W8a/Bv/R1vEfX0yhA9Cvx6/vf//E+W8i/mtN9x8f79VfAKy4xFzJ/0hfXOb/wEtfnOnFixcXQFA94+eJ70B1Pf/1dUScNOcnff6IOFXPIUHybTaJOOxGwUIG4HQU/veMf3z9Sd2aC6A5/g8a7T9x0vzHl9UrYCBy/8k29B9tbX9kBVi8v5643X15GP+Inwg+LPe/6QTRx7TEq+q0MC9+HT56iT8i7qnn1Z09e3YWpC3uqNN8+kU74fpXe6daAafj6f8R879g/MP637jRHbgA4us/ZPyP7b9XkK+AfuN/IvxJXTL/FKKu8tcXhz0AKcQdde7g211Q5ME/d4PomDjbpUs+/ZIdJz7HNoi0AOLRD7XFaT9JUP0z2yLmzbf3d0oyAGnj3xj/w6b77+1JVkCitf2ngT9c+hPGn/Pf20sIA5A8If7Z1vaficZ/LykMwEBYcX3/kZERPXEbncmnf2EnF3fRM15XJWH+V9h4cKc5eVB8jaQSP3SblbSyslKVf+pUtXbb9hPEHXUa5r8nrdTN+1vGv6X8F4/lv1copLgBSBv/+vnPyv1zkfjXwG/XBf07W9//aqv64/zbka9/r86gC4D5B4iPQHXcXxB30C8g2eq0GsUddRr0x8Adcagu8z9L4sxzTK44Vd+GzbBB9TDif4OW2e5aYAD6jb+m/1p7+C8vgxuQCLX+jX8Qf17kj5v/8jJ7A6yaDz7nHyzOnXrf/wWT5OL74hlEXOV/iQTVMXHMXxQ/66f2Zk69108QRIe3HhOX+au8C0LsDUjX6n+xMf7PjX/k/iXmBnSeEP8l489Gb4AVif8D499S/nun5BdAX3zkgTrIz4PbYRcfqNOuIv5Z0BW/JSHMH4qvCeJQXeq/srLCqx9Q7suXL8+APoMWQZj/XjWJeEEvegMGmugv5zf+dfcvVbqr/gnjf/L8yQSUEt4AWMb/BPoXCn9Z3gCk78vD/DHxj6Sbil6AoD8Gzol7PXYj6JdotYrDWP1r15TipBzN9nYD6jTRP6S4r07T97/rvHtalzcAA5H734zaf6IV/J+2mH+p4vonWts/C/yXjL+2f6mUcAbAalt/jN/4l0rLp5wBSIYVx/z1xaenn8v6fzulvydO1a+QVOKI/201+MJCPo+I2634PQVx6jOiOFUfV/SeJPhri99VJ/gXKoWkMwD9xj/G/tyjj8y/UCmV/u1yBuCT8Y/QH1n4x/cPWPhh3n+lUKqUKrZ/ogX9L7WqP84/Xq/1z/uT7U8+MgEJMgBWKH9MXN8foivFSVnaJb4lECI+h4m7XfMC+tTfFc+RhI3vqc+om5paBEF0KM6ue16c9obkqr/z4sVLaMTe7RQZgKTx9/mvyfnbzr86AHv/IQPQg/EbfwX/AfCfaSl/ewK8EegiA9Cvf/6Nf2j/qVj6u/oldwBGEHEVvyg+NDSkJe6q00T/x35ZbXHaE5IHf9sN8J+D6oqN76jnvJ5Kcra+H4/+WVtc298Tr6qH8L4jPn62jo7ONvW/bfxxf/dvZ0fK+J9If68EOwC1+g8Bf5y/DfwvN8//XdT+pVMdlkJ/GHQT6QVI5q8Gn6DqWdIlRZj/nJ8gPrjAdg3G+a+wcS+epBL/7LYo6cOHD1X5907a4ssFNk4c97/DV8GzOpLx8M8a/3r4B/BX7vzHG4C2979m/GUV/6ejJ+DiC/7B4vKjD/0fg2oSZ289e/HPeUF1ycX3xXOCOFSX+k9NTfHozLkPEJf6v3Gr3vp3gRf/DlZFo2Klq6P3Ytz8l1rBf0r0H289/2KRDEC8/fX5jX8N/mQABtrEfxD4L7Sa/5um+FeK/2sPACZei78oPjGBXHyV/+vXr6vyT5yg+iDNFV+g6meRVkBA//p15cUnqcGr6jTMf9nPE2fQMXG3f7ww/r9I//IVZVUqHavDxr/K32z/u432LxZf8QNg/I/vfyMS/1r5Q/kXix2x93+C+5+Lub+Kf9nnb6p/seOmGl5P3ENngv6sPu+/BBqleeIAnekcCPNHLv7Tnz8vq7PVp/yo/QcSh856//67UpxUoL3jg/7/gGTItBDcfN+9DWD8T6Z/9QQYf03+RZ+/Lfy/exvA+Efj/3uL+bsb4KYGv+hfk7jo/9rPVqdB8cHBQVHcQ4fis7OzK5J+s3PYr1cTxan6Imicxr33qjpN9H/jh4mXSiVEXK1fi/93WEd7+a8Y/3D+8gHA+I1/W/lLByDo/OvxG//4+xdfverQEYePXub/WEgEX6LqoyREfBCq066BoD9Uf1oNEafqNFv9g997EK8uilP1AkklDvsHhInz3P8HKmrEP/9X7gA02n/U+EfuX6zJ/7szAG3n/5vx1zr/5P3bA2D8T7L/qw6lPyIuqivE6dX3ewK6jfkvLCzobXxHnXYdxPkL4lR9nCSIe+h/q/vzzz/fgN6BAsT/y179/tZN3XEc919h9uPJNKRlj4YUMiVITBXsQaVuDJUCGVKrsi5oQWOIaNJ9kLbqVhYk6HYRSeBBG4lb1Ia1NEOCS4NIImgKbalCIJdWa/cDkKIhIdoykrj+cW3u7Gtf28c+Pj62z9c+vtlb2wOexNV9fc451OJLSM8FetHXvyI7GU7gyP8OxP8viP8WEP9xTVG08c3sjw6A2v/JYv2Ps/FflQzRzJBWN6//ScH/4r8cXRL/pOK4R5/iwXfAO0/9zsgHP3jh27f+IVV0UxuBF38HUsC889QnFif4j+D8abyx5ifpEzan/x8bPn4rRcvZ/zE+/H0D2Ez+miKGamrHU/i/zsI/ET9bf28AL28a/3G5KWIz5Ney+aP8b+Vy/Wf0PynEiz9AFrd6BRvRP6m4gz4eLNJ/P5L56NvdH8VvpUsTu3cHwa1m8NEff9KNf8kNe+KT+ceTn0YSNpf/HbIhkpMe7W5/lB8/gK71H4/lb98Cfwvwd7P/ZWHz+O/XmvH8Vob8p03jjxkAFh7rn0Dc7K6ISP7bkVB1svgL7qM/P//447NmtPxWTXn38PAwK3EsvNMSEtn7TSTT+x1fVN5h//AAePffmc5fU8RENbXN4R8cwANd6G/yNxLyWymNzeAfGEBafr79D6liqtRD3e9/WXgg8tDfQ4ie/7f04seRxt12hkL4x1D/eaTZ2S9S8rcnsPp6uNHR0Y78gXaR/iHxS5cuUYq/GVdi/8uB1uwEYP+7CvZ/VBIzJZ1L7T8C6B/LT+vvDqCs/mNkf9nI5i+KhlxG/9O0/p0BdKd/QxEZpCx3sf+a8CQ2RuIE/rD/di/CjX8v+cX39ZTEgr/9DvzVhx754ofUL9kt4Uri/06g03FdxreGSyjIP3z8o/hT+i9qmW9/3zugdas/fgA8+ZP4Cf4/VdnxW6lPpPNf4twfO4Cy+BOOv8yW30ruSn97APdE90pa/zhxT33cLErcacwO4V+M9v9CYe8vispZjP9IRARwovg7MWX3/9LK+y+hC/0Bjr9zCbDwz8LP3t8aQEH+24H8V0GOv3MJTCTn59t/Tug2f1mH8xdFXe4y/zmBRE4vTum/PdhOJBQdEd8ffePPzu622mF1VoXkt1IvhMUvkV58f1uT+F8MRsX9qa8vA81hErrJf14DPf7OJaB1kz86gJL73yvB81tJz3ePPzKAkvs/oeTjL4rKNOWLz79/ewCv4KL3jxQ3O04l3lH3Ivgfc+n3We3olMf138n3DJD86cUvkroaCOsf5R7jbw2gK/znc7r+O0knusN/TkjMz6X/z3K7/jspD3eFf2cAbB78h7BPfZQ/nTj64ns3frvfWw0PD2tG3v6iaDTI4kgbOP/rTnHkV8/4+hQXvbfTpJvA0H9LUf45X/+d5Hz8Y/mz+NsDKIn/vgh/tRh/UVS58P8yi397AOX2vyP3599LeaGE/n7+9gDo/THiEeo7Q+JoWP9FM9v9mJOl7oX6D9udLeD59zIumPZbzVBynHgHnd47+s5n528OAN7/XoL//oz+jSL5rQ6V239S4Ml/HvGfjfcfkov2F0Wt1P6BAfDrjz3+w1LR+lZSmf0nhWhxkv92Qnj/kLjZvJctPuup48XR1KLt7VQsuKfuldH/E7cI7n8HmoyrWhVK7K8ULd9JifBPxF+Mv38AgP5jZP9jafz3cXL+rdTs/meK8fcNoGT+vNz/yAIA/YP8jPzdARDFt2xJeuN76l6W+qLbMaR9SCT/GSeu/J0FoOok8TPEEO9gBPJE/LZ/ZwD/98+aVE5/ZwCl85eK9sYsoJT+9gDy8V/san9rASX0rwp3hUrtHzrxnvr8/HwmcV9DQ6Nc+ouifBFTr1kC/8OfkErrXY1OKJ//kFy0dIIF8O4fGsBD/Ps3inaO7hCGn2//4ACC/NT+Y7n531+0Mqmny+ZfFYLikeiBA281FtEi0jGkFP6m+tDQ61ajo6MzetHIxE5cjBE/jOQH/sz6f7CQ9/tOk7RVEwygBP6jatHE5Jqw/u+z9kcGUAZ/uWjhuCSu/OP4kQGUwV8r2jc+uVT+dW8A2wmh/ij4fgL4rFkUeJR4B93XaKcvitalqRGp3oOEWCfyR0vgXQ8nFOUfzR/t/1SzaFyq9pbI3x0Av/4u/+gOpWhauox/lMe/LsSLR9DH+id68LHiVge8pKJlaVOuhtTvQwppf/auL5K3VzVpH35IOwBO/bWiXemTifw8+eMGwKn/tF40a4ImyuKPGQCn/qNK0ahJUl7M4v9+fv7hAZDY91u54vPpxWdQdQr/AxKMlGHA/F35vsiI/lax/K/akbgjwZ0qnYSS+K8CHVUJaFjiBZ79Xf7QAHj1P6ACOWka0B9Wy+EfGECc/2JB/gehmMRWC+ovL5fCHx1AtP7Y2CLSsZT+1Cf+wAmrg04zTSAlfW5SB/rTylWM97ukSN7BEO5Q0d6hhDL4H5ShjqlSrSpQf1srg79/APz6P21AIcnVKti4jOdL4O8NYCe//ifAjMSJan0C7I/LJfCvCFhyEnhqcXr/g0gjv4R6pkV9rVpdAxuA/vi7ifqPG9nf7cPY4viPHhX49x+RwIgU8xTVFbA/L2fyfzUPf2cAXPv/AQxI1Ez/ugb25/X/FupfofC3B5D2wc/FH/ACEFumf70F9/cl7v2PCmPB6P0T8CcS99fXt0UH8zEs/3rdgPvA735uReJ2yuz9nhmFdyghD38Sf5x/nwzGI0pt/zrgFaPx7h8aQN7+RH7Lv68Jx7PXHsBeuC80efcPDoA7/5EGnI4+Zw9gEu6REZc59z8qMBFn6d+HpsLhOC8A6BugYryjS+X/Xrij9Amc+x+HsxEnbP5KfQLuG/pjfPsjA+DQv08DtJns3ACgb0BWflh//wA48A/y923N4wWoVQDfACnv45/M3zeAtP7ZTjxOva9vaWnQbtSAoznn+FcqlXNwXzHOkNQ/cHO8O/9JEkZ6xiwZ+SkkgWv/wWU4mabnX6k04b4zwZc/yu8NgE//QcC7WfP5VzS478hc+58S4sWx+EO46P37CA36UsBc9DWff21NB/uQ0rbeg3hHZJF+bPYebdn9nQHw6r8FjEWUfP5mgFfNWzz72wPg1b+vAcdy3u9fq52H+9Iyz/7WAPbx6j84CHcuVeT812o1FexTEs/+5gCI/MMEdXrxkZFo8SUrV/y5rf42DDCVVsC/1gL7VHPPnj2x/B987ETiDoX4PhvoFFUCz/4zYChq0B/yCri6h5o/d//AAPjy33gNzKQV8p+CuwL+CeNP5Kf1RwcQyV+M/8YyFIka8oe8AiY49kcGEGAfio7En8B/EGlr0H9DgyI5j/Gf+hzqa40o76ieienZ2E6lGQAb/yB/Bv8NCUhExvibC5ChPsexv28AefuT+G3/DaBL2ZjD+ddqVQPmeyrH/t4AOPTfUGBAzuL9a7VpmO8pHPufEtrwfvowfyLxkSj12Avfadu2bf12A02YAxnlPzUFc+UofPm/jSTw69/fDzIA/Uqk/9RJkEegybG/MwA+/ftBOKYj/c3/XYD4okHNn7+/PQCe/D3+/n4dQEOOPv9WMsAndVbHH8D/bQHPnsK/jxDZf5svv38/AIZSJfpP1RSAAYAd94/IYbyDHRE49gcYgHGF7D819Qb7d0cvyj+e/4gzgCEu/a8zfwL0Vpz/1EqL/Vc59rcHwKn/deaHcTrW3+wc668aHPsfEXIX3/ChB8XtBtr19vY2GUss0/ivrKwy/myzCP+P6PzRAXDmz3oAGo2/tQANfADc+CMD4M2/V2Hq0KDzNwew0GD6YYVjf/8AuPNnOgB9ldrfbFpn+GmVY3/fAOD9tyGh/gNItn+vytC/lcR/ZaXFcAHq950ivB9sR+C+3YyRt9MjbgLH/gwH0Pw6mf/KyudNZh+XsvnH8mfx7wxglEf/XonZGVxL6r+wUGf2dalg/yME/0eETOCpxa/78om3u2q2qx0jAr1RqSX0b7fM6BmQg/63mqH+Xndaufp33hnyv+02lv72ACAOPAP/AZnJ7+9e/4n8F8yusHkGZI792wPI+8K/Tue/axeLAehaNY1/ewALUxqLS0Dm2N8aQJH+AyT/AS37j69eqaT3X7hxbY3BM6Rx7G8OIH//AX+o/y6k5aw/ffNCPYu/uYCFhZaS9V9x9la7B7Hevm4PdFuwbwe7BelILPcjdwf6RuDY//Br2X545Ww9o785gBs3Mk/ga479AwPgy//wTCb+aR9/Sn9zAWYLN7JN4DTH/ugA8vbvJfsfPpz6N9elVr2S+fzb/jduXLv2VUvSU/9bsP5x/Dn5fyMwEN/Y2CCIX/ehx4F79bRrpvvJm9pa3YqZ/7Vr6+u15ZTXQBPG/xYm/v4B8Oe/S03ze8vtw8/W37wDzD6X0yxS5cP/bqy/bwD8+ff0SEl/bEU7X+/E3P+r9ZvrJ7XE94DEs783gPT+28D8fygnOvrS8hVXH8L/q/X19Zs31+vTyS4CjWd/dwBp/f36Qf8BJLz/n9tZ6j9x6/j39CxT/sa6Iq++Ua2a7FVY//YEzGotWdEp/3F7f+HU8f61ncv9m3Yd65deeulXZoj33wPg30I78h0k0/u7vizu77n92O4HTj8SePbveTj+5zVUefn8pIlfde0T+f+PvXppbSS7Ajhen6IWpqfHltxuvRw3CCdgOSAMJhvhhQjOylrYi5Cts8giq+ySCTSEns5GbRh6YSZeNPQkHRIGr5oee6XOaNFoBoZZCDwEhnHaolRPUanSs26pVKrHuVXnVs35ALeEfv97TyD/4fTurhV5sPwXvsfsPw4Aqf/D33oKoGsGELm/EYDuKYALzP6jALD6P3zoZwVE6e9nBaD2HwaA178u8d5HFVqdKPz/cS6qPn6W5OBfRuNvBoDYvy7y/kZSbuj63ymSz58kLvXfmvnP81P2NwLA7F9v8b5HFXVa/h1F9f97nlD0bzbd+L34/4TzzB+Hf/2vfJBR23fw/s9aUqAf8you/z0n/w2bv1sA3vmp+dfrg0B/Oq8JOqy/LmjBfskAt/9PuUiff9/+dZkPOtI1mP+tLgX+GTJu/8UB4PCvKoH/eSOBcxD/MPw8r+D2XxgACv9qtfo6xH/P8+oX4f1D8fP8Z7j9FwWAxb/691D/Ps8LF+H8PxZC/oB/4vZfEAAa/2pVDQmgKSH8f2hrIT8vIfd3DoCG/1Ew/2rYG2jsgZug/p2w9Rkv0Iz/hOSf+j+P03+di9jfK//Ev6qENuC1diD/XksL/+12MH9Xfkh/pwBQ+Vf/EB7BuIeP/fs/C//2GNOh4b+yzH/Vs79DALj8czkJwmG2Bjz69wCef2PkmP23SX+S3/SfDwCbfw5gBxij6f7uvw7w/BujYPefCwCdf+5rEAleO/dz/69h/Pkr7P72APD5A+0AY9re738L6JMSen9bABj9cyKQBq949W9DfVFE708GgNI/dw7FwXe9+b8G++Cn6P2JAHD65+oqGIjuxV8H+5y6a+VH6b/PoffP5QQwEU1f7n+jgX1OnPffmvnP88fgbwkAlb+FP5frgonwg7sl/r27AdzXziH9m003/qD+0wB+hdc/9wtAE+mZ+/2/lABrexyZ/56T/4YH/0kA3vmj98/VRTgUXnT174F+CqX/OuE/DoDG9Qfzr9V+CajC6y7+tzrkl94z4L/GMeBfq8mALNrd4vt/B7hseJkF/2EAKPyrzv4mf63WhryY8sL7fwsZGv9fFvzNAPD71/4FeTP56wX+34MugMFjFvyNABjwr52KoDSfON//L0EzE5nwX+No+B9B+5/+G5KGFx39+6CV8VcW/qn/c2z+tgBg/b3yL/c/PQXdzlrHwb/XAfWXPfu78tP2JwPA63/6Z1AdwcG/J4B+ogvkv7LMfzWUPxEAYv/Tr1RQns68P+wDoL6J3H+b9Cf5F/lbA8DsX6wpoD7ynH8fdMnwClb/fdLfEgBq/2LxLwNQoBubP/QD8A0j/rMAkPsXi8BPgM2/B/8AMOH/O44V/+LPVFCiDukP/AA8ZsV/EgB+f+gnQCT8eyLo4W1m/McBsOBf/Ar0CdA+sfo/0yDPVt8y4z8KgAn/YgP2CWhZ/Hst0KPbZYJ/y4kfif+HXPz+OW/+xeJD0CdA/X7m3wM9WfoorH+z6cYP6W8GwIp/sdgGvaf61L+vgx7couu/5+S/EdD/Q86NH5l/oShBOglT/74Aea5URuO/TvqvzfvbAgjKH41/oQC6qrXLif8PGuS5XQb8J/y2ALD7FwoypJQ+9ofdAAJT/kQAkflXnf1rS/0LfwKlGvvDboArpvytAWDxX8xvjAhIpX058r+E3AAKW/6WAJjwL/xcBcTSh/49yA0gvWXLfxZAUP+jSP0LhRaglmD6w26A1zP/5yz4TwMI6++VP6x/oQjINRi+AP0BYFJL/F354/CfBMCMf+H4j4Abu2P6d+DO025C+a8s818F9x8HwJD/cVGBA1MM/5eQ50Xlv036k/x+/N9xrPkfH9clMDDZfAFksOOkN7j895f5v3v3Acec//Hxb8DEtMt+/xLsNP4Fe/5mAKz5HzdEMDK939fBDlMY9DcCYM+/0QB7tZV+X4E6S2bR/wOORf/G/zQotH4fKibthkV/WwCM+DcKbSi121uoltpM+pMBsOLfaOQFILZOB+ggYeo/z4/YnwggAv8ckH/+byqMW6sFc456EdS/2XTjp+1vDYAl/3y+C3RxgZ6SJ3T895z8NwD9LQHg929Y/PPHIszNhXlJxPj910n/NW/+0wC88+Pwz+drMszdhRj5I8T+dn7CfxIAO/756TyFubwAo75i1n8cAEX/qrN/LbR/Pv+FFrf8aDSdXf9RAPH5e+V38s/nW3HTj6bLsP8wAFb9KxUlbntzFJb973F+/I+Q+VcqQtz6PC+M+Bn1NwLw7++Vn75/pS7H7S+/XeTvyo/F/x7HtH+lcqXG6692AvqvLPNfjcTfFgBz/pXKdbwBvKDvv036k/xh/ckAGPSvnLXi9O+i8d9f5m/nH/kTATDpf3amxOevMO9vDYBBf4P/7KwkxuUvsu9vCYBZ/1JJiMdfSID/LACG/UslOQ5/OQn+0wCY9i+VpOj9pUT4TwJg3L9UUqP2V4f+8/yM+Y8DoOKfi9C/VNKi9dcC+Tebbvxx+I8CSIB/qRRtABT895z8Nyj7DwPA6N/w61/6LkX+66T/WnB/IwA3fpb8v9v80X+Of87fxm8EgNk/78t/M7ICEuR/n4P0rzr710D8K4S/nd/0j6qAJPmTAdD198ofxH9zPD/6+/QnAmDfP4oCkuVvDcCZny1/+gWY/AnytwQQ7vpj8d/c1Gjyawv8Xfkx+88CSIp/JqPS81eD+a8s81+NzX8aQHL8MxmJlr9E3X+b9Cf5afhPAkiSfyYj0/GXsfjvL/O38y/2HweQLP9MRqThLybHf8o/DoAJ/zPv/lQKSKb/MIDk+Wey4AUk1N8MIIH+RgEKrL+SUH8jgET6ZzIl0AIS63+fS6h/JpvtalD82u9N/3n+BPjbAgjsn8Pnn81+qsL4q++D+DebbvxY/B9xyfXPZl/JEP7yBbz/npP/Rgz+RABx+Tco+WezGTG8v1iO13+d9F+D9bcGkDx/Y5Sw/soWVn87/5z/PQ/+lgBi9s9T8c/uvB6E4R+cJ9x/FoBf/6qzfw3Ev0L42/l9+BvzXgruL10l3X8aALC/V/4g/u78dv9s9ls5qL/weeL9JwEk13/HGDGYv7iVfP9RAEfJ9t/ZaQfxbw/5E+4/DMAvP3P+OzvXA7/8g+tF/q78rPmbAaTAf2fnRvLnLz0N6L+yzH8Vlb8RQCr8Dw+/Efz4Cx/T998m/Un+qPwfcSnxN0b07q9sofHfX+Zv5/fn/5JLjf/hYcurfytJ/vdd/ScBIPM/o+F/cPC15Gn960n2f0T6jwNIh//BwbeCh/X/eZr8RwGw75/15H9wcKJ4Wv/p8X/ApcP/YDK7n6lu/OqLlPmbAaTKf3f3wmUNCBdj/3n+hPobAfj2zzHtb4zi/vwH8G823fgx+z/g0ue/u3vtuAbUazr+e07+G0j8xwFE599A4H9y0nFYA0Infv910n+Nvv8ogLT5n5wczq0BpYzZ384/538voP8wgMj983H7n5yUnxBrQD3fSo//S4u/GcBy/6qzfw3Ev0L42/lp+Zf/cyPP/OWnKfOf8JsBhPb3yh/E350/hL8xb8SJv/gmtf4PuCT52/kP7fxW/3J5qzsw+QfdrfT6DwNIjf8J4V8u//rKWAPy1ZQ/hf5GAO781P3/z14d4zaOZAEYfiiySLTEAywMw7BhSVhHMiEoMhpoGFDWEBg5EdCJA11BZ1gseg8gOPENHG80MTHAHGGSieYAnQ5NS5aqSFWRVBWrinzvCt//3jPpv17//PXrp8hfyN8F/zH02j+b6Rn+FzL/a+v9jwJAf43+c9af5TfpfwgA/c37L2T+PP/5/p8BoH8X/K9q+6/AuP8L+uvyv5f5r1a7ANC/r/4fAbjlf4v+6vzzADrmvyz3n6F/if97AL30nx78i/w98s8CEPr/G/15/+1WxO+a/wrQX6X/Y5n/xGJ/LgC1/j/QX+A/Yv1vzPhvAP1t8+f5C/6XCv2ZALT436G/Sf83if8GfuP8v5X7f1fi/8D48/zor8V/LPLfwN+1/KvyN/EX86O/Fv8NDBz15/mfeH70r+If7gPonP8z579m/F/RP/dfhRD995O/5/5C/m76v1+ACP0r+V/I/K9d9M8CoF/RX63/nPVn+e3yj2MKPvob8V/I/Hl+Lf6pD/5X9HfS/0qBfxz7QNr0f0F/Xf73Mv9VmX9K4Av698t/c+Qfx0PwrPa/RX+t/lkAgdP+y3L/GfpX848DgP933n968C/y99s/AYConB/93/m3In73/eMwC4CifzP/xzL/iVP+Kc0C8JX4/0B/gf+I9b+xxD+O/SwAgv7m/Hn+gv+lVv+UZAF46vzv0N+k/1td/zj2sgDgT97/uxL/B8af50d/Lf5jmT/DH8fv/hB9O2/9m/iL+dG/Jf8wD8C33p/nf+L50b+Rf+rnARDn/Z85/zXj/4r+5f5xTPIAvB76C/l7458EeQAwQH/W/0Lmf90J/zj88AeK/k3956w/y2+7f0p3ARD01+u/kPnz/K34JwnZBeChv+X+V1r8U28XAAx0+L+gvy7/e5n/qop/Eu79gaJ/N/03Iv+UfgZArPC/Rf82/ZOEfAYQOOG/LPefoX8z/zT4DACizvhPD/5FfvQ/8k8OHyD7Aej/r+1WxN89//TwAbIfgP5i/8cy/4nL/kly9AF2P6Cq/w/0F/iPWP8bW/3DY//8B6C/Xn+ev+B/2aZ/cvwB8h9Q0/8O/U36v53rnzIfAICe5f/A+PP86K/FfyzzjwX+CWX94Us1/ib+Yn70b8//wJ+kQy4AGFjiz/M/8fzor8A/CXl/8B3xf+b814z/K/pX8k/9QgBeZ/2F/P30T5KgEADQfvpfyPyvO+if0qI/DNFf7D9n/Vl+p/yTZFgSAETor8B/IfPn+U34h2X+QNDfBv8r/f4JKQ0ABo39X9Bfl/+9zH9V37/8AOxPAPq76b+p7J+eOAAfJ6Ad/1v0N+d/6gDkJ8AS/2W5/wz9z/c/fQCyE+CU//TgX+RH/1P+pw9AdgJ64r/divi77S86AAAR+uf8Bf9JZ/xFB4A5AQw/+pf6j1j/Gwf806EwAKDor8Kf5y/4X5ryp2J/8Mr879DfpP+bQn/ZAQDwZf4PjD/Pj/5a/Mcy/7iivy/zBxjs+Zv4i/nRvz3/Uv40lPsDac+f53/i+dFfrX9KKgQA1Br/Z85/zfi/on9df1rFH4K/3PUX8vfePw0qBQCkq/4XMv/rbvtXegAfT6Dv/nPWn+V31Z9W9YdggP5V/Bcyf57fqH/VB5A/AfRvxf+qTf/KD+B9/NP+L+ivy/9e5r86w9+v4w8Qob/F/pv6/mE9f/B+V+Z/i/7m/VOvZgBAWvNflvvP0F+hP6nrD+Bb5T89+Bf50V/m79f3B6Dd8N9uRfz98KdN/AGi7vs/lvlPuuYfNvMHb4D+B/8R63/jkH/QMAAYon8Ff56/4H9p1j8dNvUHIOjfsv+ben/S3D8r4Nif50d/Lf5jmX/cnj+Af9pfzI/+7fkL+FP/PP9dAQr8ef4nnh/9rfTPC2jD/5nzXzP+r+hvyj8rwFJ/IT/6K/PPC3DP/0Lmf43+1QvotP+c9Wf50T8fgv4LmT/Pb9yfqPNnCkD/Zv5XLvsDDAfor9T/Xua/Oss/HKr1B/Ai9Dfiv2nkH6j2z4ZW8L9Ffxv8qQb+bPzz/Zfl/jP0V+nv6/EHIO34Tw/+RX70l/oTXf4AXmS3/3Yr4u+Hf+jp88/Gd9f/scx/0jV/bed/P+Q/PfAfsf437vhrPP/7CWiP/Xn+gv+lUX8a6PffHQH0P9//TbV/C+u/PwLor8Z/LPOPq/u3tP67IzBAfzP+p/jD1tZ/N77An+d/4vnRX7W/3zJ/Nh5t7P/M+a8Z/1f0r+tPvfb9syFRa/5C/r77h0Mj/HkCAyv8L2T+1x32b/358wk45T9n/Vl+F/0N8xcT6IT/QubP85vyt4A/TyBCfzG/Hn9L+N9nSNG/4vqX+q8a+NOhaXVmAn+A/mf7b6r6h35gWrw4hKJ/O/6WLf9hAhId+S/L/Wfof5Z/SCxcfraBOv7Tg3+RH/15f2q3/r4BOmjBf7sV8XfQP3RCfzdeFoFJ/8cy/4m7/hm+Z9q0QQR+9D/7/Ues/411/qHvIP5xBTT6w0l/nr/gf6nZP9v7Fuz/Ka8OagAAYRiKHsggWeffB04miS+BUy/7Fl6TWtpLDCGqMrtH+t8vfzoUwEuew3/0PjTW9zhEZgAAAABJRU5ErkJggg==
// @match        *://*.baidu.com/*
// @match        *://haokan.baidu.com/*
// @match        *://*.google.com/*
// @match        *://*.google.com.hk/*
// @match        *://*.bing.com/*
// @match        *://*.so.com/*
// @match        *://*.zhihu.com/*
// @match        *://*.douban.com/*
// @match        *://*.weibo.com/*
// @match        *://*.weibo.cn/*
// @match        *://twitter.com/*
// @match        *://x.com/*
// @match        *://*.youtube.com/*
// @match        *://*.bilibili.com/*
// @match        *://*.csdn.net/*
// @match        *://mp.weixin.qq.com/*
// @match        *://*.youku.com/*
// @match        *://v.qq.com/*
// @match        *://*.v.qq.com/*
// @match        *://www.52pojie.cn/*
// @match        *://*.yandex.com/*
// @match        *://*/*
// @inject-into  content
// @run-at       document-start
// @grant        GM_addStyle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        GM_xmlhttpRequest
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @grant        GM_addValueChangeListener
// @grant        GM_info
// @grant        GM_setClipboard
// @noframes
// @connect      baidu.com
// @connect      bilibili.com
// @connect      dict.iciba.com
// @connect      translate.googleapis.com
// @connect      www.googleapis.com
// @connect      api.dictionaryapi.dev
// @connect      api-free.deepl.com
// @connect      api.mymemory.translated.net
// @connect      jianguoyun.com
// @connect      github.com
// 说明：本脚本不预授权任何第三方识别/解析服务。你在面板里自行填写的接口域名，
//   首次调用时管理器会弹窗询问是否允许访问，选「允许」即可（不填则永不发起请求）。
// @connect      dropboxapi.com
// @connect      microsoft.com
// @connect      yandex.net
// @license      MIT
// @homepageURL  https://github.com/bigoceans
// @supportURL   https://github.com/bigoceans
// @downloadURL https://update.greasyfork.org/scripts/594888/%E5%85%A8%E7%BD%91%E5%87%80%E5%8C%96%E5%A4%A7%E5%B8%88%20NetClean%20%E2%80%94%20%E5%B9%BF%E5%91%8A%E8%BF%87%E6%BB%A4%20%2B%20%E5%88%92%E8%AF%8D%E6%90%9C%E7%B4%A2%20%2B%20%E6%90%9C%E7%B4%A2%E7%BE%8E%E5%8C%96.user.js
// @updateURL https://update.greasyfork.org/scripts/594888/%E5%85%A8%E7%BD%91%E5%87%80%E5%8C%96%E5%A4%A7%E5%B8%88%20NetClean%20%E2%80%94%20%E5%B9%BF%E5%91%8A%E8%BF%87%E6%BB%A4%20%2B%20%E5%88%92%E8%AF%8D%E6%90%9C%E7%B4%A2%20%2B%20%E6%90%9C%E7%B4%A2%E7%BE%8E%E5%8C%96.meta.js
// ==/UserScript==

(function() {
  'use strict';

  const HOST = location.hostname;

  const HREF = () => location.href;
  const IS_MOBILE = /(phone|pad|pod|iPhone|iPod|ios|iPad|Android|Mobile|BlackBerry|IEMobile|MQQBrowser|JUC|Fennec|wOSBrowser|BrowserNG|WebOS|Symbian|Windows Phone)/i.test(navigator.userAgent);
  const VERSION = '3.0.0';

  const NC_DOC = {
    readme: 'https://github.com/bigoceans/netclean/blob/main/README.md',
    thirdParty: 'https://github.com/bigoceans/netclean/blob/main/README.md#third-party',
    greasy: 'https://greasyfork.org/scripts/594888'
  };

  const NC_DOC_BTN = '<button type="button" class="zk-doc-btn" data-doc="thirdParty">'
    + '手头没有合适的站点？查看可用清单 →</button>';

  const LEGAL_HASH = '2026-09-terms-v1';
  const NC_Z_TOP = 0x7FFFFFFF;

  const NC_JSON = 'application/json';
  const NC_CFG_PATH = '/netclean/netclean-config-v6.json';

  function ncThemeByTime() { const h = new Date().getHours(); return (h < 6 || h >= 18) ? 'dark' : 'light'; }

  window.__NC_DEBUG = /[?&]ncdebug/.test(location.search) || (typeof GM_getValue === 'function' && GM_getValue('nc_debug') === 1);
  function dbg() { if (!window.__NC_DEBUG) return; try { console.log.apply(console, arguments); } catch (e) {} }

  const _ncNetLog = [];
  function ncNetLog(url, tag) {
    try {
      let host = '';
      try { host = new URL(url).hostname; } catch (e) { host = String(url || '').split('/')[0]; }
      if (!host) return;
      const t = Date.now();
      for (let i = 0; i < _ncNetLog.length; i++) {
        const e = _ncNetLog[i];
        if (e.host === host && e.tag === tag) { e.n++; e.last = t; return; }
      }
      _ncNetLog.push({ host: host, tag: tag, n: 1, last: t });
      if (_ncNetLog.length > 40) _ncNetLog.shift();
    } catch (e) {}
  }

  function ncContentBlock(cfg) {
    return !!(cfg && cfg.contentBlock);
  }

  function ncToNum(v, dflt) {
    var n = parseFloat(v);
    return (isFinite(n) ? n : dflt);
  }

  function ncParseKwList(raw) {
    var out = [];
    String(raw || '').split(/[\n;,，；]+/).forEach(function (seg) {
      var t = String(seg || '').trim();
      if (!t) return;
      var m = /^\/(.+)\/([i]*)$/.exec(t);
      if (m) {
        try { out.push({ re: new RegExp(m[1], m[2] || '') }); return; } catch (e) {  }
      }
      out.push({ kw: t });
    });
    return out;
  }
  function ncKwListHit(text, list) {
    var s = String(text || '');
    if (!s || !Array.isArray(list) || !list.length) return false;
    for (var i = 0; i < list.length; i++) {
      var e = list[i];
      try { if (e.re ? e.re.test(s) : (e.kw && s.indexOf(e.kw) >= 0)) return true; } catch (err) {}
    }
    return false;
  }

  const _nativeSetInterval = window.setInterval.bind(window);
  const _nativeClearInterval = window.clearInterval.bind(window);
  const _nativeSetTimeout = window.setTimeout.bind(window);
  const _nativeClearTimeout = window.clearTimeout.bind(window);
  const _ncTimers = new Map();
  const _ncTimeouts = new Map();

  function ncInterval(fn, ms, id) {
    if (id != null) {
      const old = _ncTimers.get(id);
      if (old != null) { try { _nativeClearInterval(old); } catch (e) {} _ncTimers.delete(id); }
    }
    const h = _nativeSetInterval(fn, ms);
    _ncTimers.set(id != null ? id : h, h);
    return h;
  }
  function ncClearInterval(h) {
    try { _nativeClearInterval(h); } catch (e) {}
    for (const k of _ncTimers.keys()) { if (_ncTimers.get(k) === h) { _ncTimers.delete(k); break; } }
  }

  function ncClearIntervalById(id) {
    if (id == null) return;
    const h = _ncTimers.get(id);
    if (h != null) { try { _nativeClearInterval(h); } catch (e) {} _ncTimers.delete(id); }
  }
  function ncTimeout(fn, ms, id) {
    if (id != null) {
      const old = _ncTimeouts.get(id);
      if (old != null) { try { _nativeClearTimeout(old); } catch (e) {} _ncTimeouts.delete(id); }
    }

    let h;
    const wrapped = function () {
      _ncTimeouts.delete(id != null ? id : h);
      return fn.apply(this, arguments);
    };
    h = _nativeSetTimeout(wrapped, ms);
    _ncTimeouts.set(id != null ? id : h, h);
    return h;
  }
  function ncClearTimeout(h) {
    try { _nativeClearTimeout(h); } catch (e) {}
    for (const k of _ncTimeouts.keys()) { if (_ncTimeouts.get(k) === h) { _ncTimeouts.delete(k); break; } }
  }
  window.addEventListener('pagehide', function () {
    _ncTimers.forEach(function (h) { try { _nativeClearInterval(h); } catch (e) {} });
    _ncTimers.clear();
    _ncTimeouts.forEach(function (h) { try { _nativeClearTimeout(h); } catch (e) {} });
    _ncTimeouts.clear();
  });

  const setInterval = ncInterval;
  const clearInterval = ncClearInterval;
  const setTimeout = ncTimeout;
  const clearTimeout = ncClearTimeout;
  const PROCESSED = 'data-adc-v6';
  const DARK_CLASS = 'adc-dark-mode';

  const KNOWN_DOMAINS = ['baidu.com','google.com','google.com.hk','bing.com','so.com','zhihu.com','douban.com','weibo.com','twitter.com','x.com','youtube.com','bilibili.com','csdn.net','mp.weixin.qq.com','weixin.qq.com','youku.com','v.qq.com','52pojie.cn','haokan.baidu.com'];
  function inKnownDomain() {
    return KNOWN_DOMAINS.some(d => HOST === d || HOST.endsWith('.' + d) || HOST.indexOf(d) !== -1);
  }

  function escHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  const escAttr = escHtml;
  const escapeHtml = escHtml;

  let BLOCKING_PAUSED = false;

  const STATS = { skippedAds: 0, byKind: {} };

  const NC_STAT_KINDS = [
    { k: 'net',    label: '网络请求' },
    { k: 'css',    label: '样式规则' },
    { k: 'video',  label: '视频贴片' },
    { k: 'script', label: '脚本注入' }
  ];
  const NC_STAT_KIND_LABEL = {};
  NC_STAT_KINDS.forEach(function (o) { NC_STAT_KIND_LABEL[o.k] = o.label; });

  let _zkDashRange = 7;
  const ZK_DASH_COLORS = ['#1677ff', '#69b1ff', '#91caff', '#bae0ff'];
  const BLOCKED_SELECTORS = new Set();
  const COUNTED_ADS = new WeakSet();
  const TOTAL_ADS_KEY = 'adc_total_blocked_ads_v2';
  const SITE_ADS_KEY = 'adc_site_blocked_ads_v2';

  const NC_STATS_DAILY_KEY = 'adc_stats_daily_v1';
  const NC_STATS_KEEP_DAYS = 90;

  const NC_SEC_PER_AD = 3.5;
  let totalBlocked = 0;
  try { totalBlocked = parseInt(GM_getValue(TOTAL_ADS_KEY, '0'), 10) || 0; } catch(e) { totalBlocked = 0; }
  let siteBlocked = {};
  try { siteBlocked = JSON.parse(GM_getValue(SITE_ADS_KEY, '{}')) || {}; } catch(e) { siteBlocked = {}; }

  function ncTodayKey(d) {
    const t = d || new Date();
    const p = n => (n < 10 ? '0' + n : '' + n);
    return t.getFullYear() + '-' + p(t.getMonth() + 1) + '-' + p(t.getDate());
  }

  function ncDayOffsetKey(offset) {
    const t = new Date();
    t.setDate(t.getDate() + offset);
    return ncTodayKey(t);
  }
  let ncStatsDaily = {};
  try {
    const raw = JSON.parse(GM_getValue(NC_STATS_DAILY_KEY, '{}'));
    if (raw && typeof raw === 'object' && !Array.isArray(raw)) ncStatsDaily = raw;
  } catch (e) { ncStatsDaily = {}; }
  let _statsDirty = false;

  const NC_DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
  function ncValidDayKey(day) {
    if (!NC_DAY_RE.test(day)) return false;
    const t = new Date(day + 'T00:00:00');
    return !isNaN(t.getTime()) && ncTodayKey(t) === day;
  }
  function ncPruneStatsDaily() {
    const minKey = ncDayOffsetKey(-(NC_STATS_KEEP_DAYS - 1));
    let changed = false;
    Object.keys(ncStatsDaily).forEach(function (day) {
      const rec = ncStatsDaily[day];
      const bad = !ncValidDayKey(day) ||
                  !rec || typeof rec !== 'object' || Array.isArray(rec) ||
                  typeof rec.n !== 'number' || !isFinite(rec.n) || day < minKey;
      if (bad) { delete ncStatsDaily[day]; changed = true; }
    });
    return changed;
  }

  if (ncPruneStatsDaily()) { try { GM_setValue(NC_STATS_DAILY_KEY, JSON.stringify(ncStatsDaily)); } catch (e) {} }

  function persistTotalStats() {
    try { GM_setValue(TOTAL_ADS_KEY, String(totalBlocked)); } catch(e) {}
    try { GM_setValue(SITE_ADS_KEY, JSON.stringify(siteBlocked)); } catch(e) {}
    if (_statsDirty) {
      _statsDirty = false;
      try { GM_setValue(NC_STATS_DAILY_KEY, JSON.stringify(ncStatsDaily)); } catch (e) {}
    }
  }

  function ncBumpStats(n, kind) {
    n = parseInt(n, 10);
    if (!(n > 0)) return;
    if (!NC_STAT_KIND_LABEL[kind]) kind = 'script';
    STATS.skippedAds += n;
    STATS.byKind[kind] = (STATS.byKind[kind] || 0) + n;
    totalBlocked += n;
    siteBlocked[HOST] = (siteBlocked[HOST] || 0) + n;
    const day = ncTodayKey();
    const rec = ncStatsDaily[day] || (ncStatsDaily[day] = { n: 0, k: {} });
    rec.n += n;
    if (!rec.k || typeof rec.k !== 'object') rec.k = {};
    rec.k[kind] = (rec.k[kind] || 0) + n;

    ncPruneStatsDaily();
    _statsDirty = true;
  }

  function ncSavedSeconds(ads) {
    const n = (ads == null) ? STATS.skippedAds : ads;
    return Math.max(0, Number(n) || 0) * NC_SEC_PER_AD;
  }

  function ncFmtDuration(sec) {
    sec = Math.max(0, Math.round(Number(sec) || 0));
    if (sec < 60) return sec + ' 秒';
    const m = Math.floor(sec / 60);
    if (m < 60) return m + ' 分 ' + (sec % 60) + ' 秒';
    const h = Math.floor(m / 60);
    if (h < 24) return h + ' 小时 ' + (m % 60) + ' 分';
    return Math.floor(h / 24) + ' 天 ' + (h % 24) + ' 小时';
  }

  function ncStatsSeries(days) {
    const out = [];
    const n = Math.max(1, parseInt(days, 10) || 7);
    for (let i = n - 1; i >= 0; i--) {
      const day = ncDayOffsetKey(-i);
      const rec = ncStatsDaily[day];
      out.push({ day: day, n: (rec && rec.n) || 0 });
    }
    return out;
  }

  function ncStatsKindTotals() {
    const out = {};
    NC_STAT_KINDS.forEach(function (o) { out[o.k] = 0; });
    Object.keys(ncStatsDaily).forEach(function (day) {
      const k = ncStatsDaily[day] && ncStatsDaily[day].k;
      if (!k || typeof k !== 'object') return;
      Object.keys(k).forEach(function (kk) {
        if (!(kk in out)) out[kk] = 0;
        out[kk] += Number(k[kk]) || 0;
      });
    });

    return out;
  }
  function registerBlockedSelectors(cssText) {

    cssText.split('}').forEach(rule => {
      const idx = rule.indexOf('{');
      if (idx < 0) return;
      const sel = rule.slice(0, idx).trim();
      if (!sel || sel.startsWith('@')) return;
      sel.split(',').forEach(s => {
        s = s.trim();
        if (s && !s.startsWith('@')) BLOCKED_SELECTORS.add(s);
      });
    });
  }
  let _lastCountTime = 0;
  function countBlockedAds() {
    if (BLOCKING_PAUSED) return;
    const cfg = getScriptCfg();
    if (cfg.adStats === false) return;
    const now = Date.now();
    if (now - _lastCountTime < 1500) return;
    _lastCountTime = now;
    let added = 0;

    const BATCH = 30;
    for (let i = 0; i < BLOCKED_SELECTORS.length; i += BATCH) {
      const batch = BLOCKED_SELECTORS.slice(i, i + BATCH);
      let nodes = null;
      try { nodes = document.querySelectorAll(batch.join(',')); } catch (e) { nodes = null; }
      if (nodes) {
        nodes.forEach(el => {
          if (!COUNTED_ADS.has(el)) {
            COUNTED_ADS.add(el);
            added++;
          }
        });
      } else {
        batch.forEach(sel => {
          try {
            document.querySelectorAll(sel).forEach(el => {
              if (!COUNTED_ADS.has(el)) {
                COUNTED_ADS.add(el);
                added++;
              }
            });
          } catch (e) { dbg('[NetClean] 广告选择器计数失败（选择器：' + sel + '）', e); }
        });
      }
    }
    if (added) {
      ncBumpStats(added, 'css');
      persistTotalStats();
      try { ncScheduleAdBadge(); } catch (e) {}
    }
  }

  const DEFAULT_SEL_ENGINES = [
    { id: 'open',  name: '打开网站',   icon: 'link',        url: '',                                                        enabled: true, order: 1,  onlyURL: true },
    { id: 'copy',  name: '复制',       icon: 'copy',        url: '',                                                        enabled: true, order: 2,  action: 'copy' },
    { id: 'baidu', name: '百度',       icon: 'baidu',       url: 'https://www.baidu.com/s?wd={keyword}',                     enabled: true, order: 3 },
    { id: 'goog',  name: 'Google',     icon: 'google',      url: 'https://www.google.com/search?q={keyword}',                 enabled: true, order: 4 },
    { id: 'bing',  name: '必应',       icon: 'bing',        url: 'https://www.bing.com/search?q={keyword}',                   enabled: true, order: 5 },
    { id: 'bili',  name: '哔哩哔哩',   icon: 'bilibili',    url: 'https://search.bilibili.com/all?keyword={keyword}',         enabled: true, order: 6 },
    { id: 'yt',    name: 'YouTube',    icon: 'youtube',     url: 'https://www.youtube.com/results?search_query={keyword}',    enabled: true, order: 7 },
    { id: 'wb',    name: '微博',       icon: 'weibo',       url: 'https://s.weibo.com/weibo?q={keyword}',                     enabled: true, order: 8 },
    { id: 'wiki',  name: 'Wikipedia',  icon: 'wiki',        url: 'https://zh.wikipedia.org/wiki/{keyword}',                   enabled: true, order: 9 },
    { id: 'bfy',   name: '百度翻译',   icon: 'translate',   url: 'https://fanyi.baidu.com/#auto/zh/{keyword}',                enabled: true, order: 10 },
    { id: 'xhs',   name: '小红书',     icon: 'xiaohongshu', url: 'https://www.xiaohongshu.com/search_result?keyword={keyword}', enabled: true, order: 11 }
  ];

  const SS_ICONS = {
    link:        '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M10.6 13.4a1 1 0 0 1 0-1.4l3-3a3 3 0 1 1 4.2 4.2l-1.5 1.5a1 1 0 1 1-1.4-1.4l1.5-1.5a1 1 0 0 0-1.4-1.4l-3 3a1 1 0 0 1-1.4 0Zm2.8-2.8a1 1 0 0 1 0 1.4l-3 3a3 3 0 0 0 4.2 4.2l1.5-1.5a1 1 0 1 1 1.4 1.4l-1.5 1.5a5 5 0 1 1-7.1-7.1l3-3a1 1 0 0 1 1.4 0Z"/></svg>',
    copy:        '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M16 1H4v2h12V1Zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Zm0 16H8V7h11v14Z"/></svg>',
    baidu:       '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#2932e1"/><text x="12" y="17" text-anchor="middle" font-size="14" fill="#fff" font-family="sans-serif" font-weight="bold">百</text></svg>',
    google:      '<svg viewBox="0 0 24 24"><text x="12" y="18" text-anchor="middle" font-size="18" font-weight="bold" fill="#4285F4" font-family="sans-serif">G</text></svg>',
    bing:        '<svg viewBox="0 0 24 24"><path fill="#008373" d="M6 2v14l8 5 5-3-7-4V8L9 6v8l4 2-5 3V2z"/></svg>',
    bilibili:    '<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="15" rx="4" fill="#00aeec"/><text x="12" y="16" text-anchor="middle" font-size="9" fill="#fff" font-family="sans-serif" font-weight="bold">B</text></svg>',
    youtube:     '<svg viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="12" rx="4" fill="#ff0000"/><polygon points="10,9 16,12 10,15" fill="#fff"/></svg>',
    weibo:       '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#e6162d"/><text x="12" y="16" text-anchor="middle" font-size="10" fill="#fff" font-family="sans-serif" font-weight="bold">微</text></svg>',
    wiki:        '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#fff" stroke="#666" stroke-width="1"/><text x="12" y="17" text-anchor="middle" font-size="13" fill="#000" font-family="serif" font-weight="bold">W</text></svg>',
    translate:   '<svg viewBox="0 0 24 24"><rect width="24" height="24" rx="4" fill="#1677ff"/><text x="12" y="17" text-anchor="middle" font-size="12" fill="#fff" font-family="sans-serif">译</text></svg>',
    xiaohongshu: '<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" fill="#ff2442"/><text x="12" y="16" text-anchor="middle" font-size="9" fill="#fff" font-family="sans-serif" font-weight="bold">红</text></svg>'
  };
  const SS_SVG_SAFE_TAGS = new Set(['svg','path','rect','circle','ellipse','line','polyline','polygon','text','g','defs','use','linearGradient','radialGradient','stop','title','desc']);
  const SS_SVG_SAFE_ATTRS = new Set(['viewBox','d','cx','cy','r','rx','ry','x','y','x1','y1','x2','y2','width','height','fill','stroke','stroke-width','stroke-linecap','stroke-linejoin','stroke-dasharray','opacity','transform','points','text-anchor','font-size','font-family','font-weight','fill-opacity','stroke-opacity','gradientUnits','offset','stop-color','stop-opacity','xmlns','href','xlink:href']);
  function ssSanitizeSvg(html) {
    return html.replace(/<\/?(\w+)([^>]*)>/g, (match, tag, attrs) => {
      if (!SS_SVG_SAFE_TAGS.has(tag.toLowerCase())) return '';
      const cleanAttrs = attrs.replace(/\s([\w:-]+)\s*=\s*"[^"]*"/g, (m, name) => {
        const n = name.toLowerCase();
        if (n.startsWith('on')) return '';
        if (n === 'href' || n === 'xlink:href') { const v = m.match(/=\s*"([^"]*)"/); if (v && /^\s*javascript:/i.test(v[1])) return ''; }
        if (!SS_SVG_SAFE_ATTRS.has(n)) return '';
        return m;
      }).replace(/\s([\w:-]+)\s*=\s*'[^']*'/g, (m, name) => {
        const n = name.toLowerCase(); if (n.startsWith('on') || !SS_SVG_SAFE_ATTRS.has(n)) return ''; return m;
      }).replace(/\s([\w:-]+)\s*=\s*[^\s>]+/g, (m, name) => {
        const n = name.toLowerCase(); if (n.startsWith('on') || !SS_SVG_SAFE_ATTRS.has(n)) return ''; return m;
      });
      return '<' + tag + cleanAttrs + (match.endsWith('/>') ? '/>' : '>');
    });
  }
  function ssRenderIcon(val) {
    if (!val) return SS_ICONS.copy;
    if (SS_ICONS[val]) return SS_ICONS[val];
    if (/<svg[\s>]/i.test(val)) return ssSanitizeSvg(val);
    if (/^https?:\/\//i.test(val) || /^data:image\//i.test(val)) return '<img src="' + val.replace(/"/g, '&quot;') + '" style="width:22px;height:22px;border-radius:6px;object-fit:cover"/>';
    return SS_ICONS.copy;
  }

  function localizeIcon(url) {
    return new Promise(resolve => {
      if (!url || !/^https?:\/\//i.test(url)) { resolve({ ok: false, reason: '不是图片网址' }); return; }
      let done = false;
      const finish = r => { if (!done) { done = true; resolve(r); } };
      try { ncNetLog(url, 'icon'); } catch (e) {}
      GM_xmlhttpRequest({
        method: 'GET', url, responseType: 'blob', timeout: 12000,
        onload: r => {
          const blob = r.response;
          if (!blob || (blob.size || 0) === 0) { finish({ ok: false, reason: '图片为空或下载失败' }); return; }
          try {
            const reader = new FileReader();
            reader.onload = () => {
              const dataUrl = reader.result;
              const img = new Image();
              img.onload = () => {
                try {
                  const S = 32;
                  const iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
                  if (!iw || !ih) { finish({ ok: false, reason: '图片尺寸异常' }); return; }
                  const cv = document.createElement('canvas'); cv.width = S; cv.height = S;
                  const ctx = cv.getContext('2d');
                  ctx.clearRect(0, 0, S, S);
                  const scale = Math.min(S / iw, S / ih);
                  const w = Math.max(1, Math.round(iw * scale)), h = Math.max(1, Math.round(ih * scale));
                  ctx.drawImage(img, Math.round((S - w) / 2), Math.round((S - h) / 2), w, h);
                  finish({ ok: true, data: cv.toDataURL('image/png') });
                } catch (e) { finish({ ok: false, reason: '转换失败：' + (e && e.message || e) }); }
              };
              img.onerror = () => finish({ ok: false, reason: '图片解码失败（可能是损坏文件）' });
              img.src = dataUrl;
            };
            reader.onerror = () => finish({ ok: false, reason: '读取失败' });
            reader.readAsDataURL(blob);
          } catch (e) { finish({ ok: false, reason: '封装失败' }); }
        },
        onerror: () => finish({ ok: false, reason: '网络请求失败' }),
        ontimeout: () => finish({ ok: false, reason: '请求超时' })
      });
    });
  }

  const SCRIPT_BLACKLIST_PRESET = [
    'icbc.com.cn', 'ccb.com', 'abchina.com', 'boc.cn', 'bankcomm.com', 'cmbchina.com',
    'citicbank.com', 'cib.com.cn', 'spdb.com.cn', 'pingan.com', 'cmbc.com.cn', 'cebbank.com', 'hxb.com.cn',
    'alipay.com', 'paypal.com',
    'gov.cn',
    'mail.qq.com', 'mail.163.com', 'mail.sina.com.cn', 'mail.126.com', 'outlook.com', 'outlook.live.com',
    'localhost', '127.0.0.1'
  ];

  const DEFAULT_CONFIG = {
    baidu: {

      baiducss: true, googlecss: true, bingcss: true, yandexcss: true, so360css: true,

      kgbaidued: false, baidulogo: false, baidulianjie: false,
      baiduhot: false, baidueye: false,
      baidumenu: false,
      kggoogleed: false, googleAI: false,
      kg360ed: false, kgyandexed: false,
      kgbinged: false, bingAI: false,
      kgtwied: false, kgtwimv: false,
      kgyoued: false, kgyoumv: false,
      kgweixined: false,
      kgdoubaned: false,
      pojieSignIn: false,
      ytpRotate: false,
      haokanPauseAd: false,
      kgzhihued: false,

      zhihuLowQuality: false, zhihuLQMinLen: 30, zhihuLQMinUpvotes: 5, zhihuLQHideFolded: false, zhihuLQWhitelist: '',
      kgbilied: false, kgbiliLogin: false, kgbiliQuality: false,

      biliDanmaku: false, biliDanmakuKeywords: '',

      biliComments: false, biliNoPause: false, biliHomeRefresh: false, biliLiveQuality: false, biliMobile: false,
      kgweiboed: false, kgweibomv: false,

      weiboTimeline: false, weiboTimelineHidePromo: false, weiboTimelineHideDup: false,
      kgpingbis: 'known', kgpingbiiframe: false, contentBlock: true,
      darkMode: false, cleanCopy: false, autoUnfold: false, linkBypass: false,
      ldNewTab: false, ldFloor: false, ldQuickShare: false, videoSpeed: '1',

      videoSpeedFloat: false,

      videoPip: false, videoLoop: false, videoShot: false, videoVolMemory: false,

      siteOverrides: {},

      customSelectors: '',

      uiLang: 'zh-CN',

      uiTheme: 'light',

      uiThemeAskOff: false,
      shortcutPanel: false, shortcutPause: false, shortcutYtp: false,
      baidueyecolor: 'rgba(204,232,207,1)',

      baidueyestrength: 'standard',

      baidueyerest: true, baidueyeScheduleEnabled: false, baidueyeScheduleOn: '07:00', baidueyeScheduleOff: '22:00',

      baidueyeSunAuto: false, baidueyeLat: '', baidueyeLon: '', baidueyeFade: false,
      csdnAd: false, csdnLink: false, csdnExpand: false, csdnClean: false, xhsclean: false, juejinclean: false, sfclean: false,

      adStats: true,

      siteScopeMode: 'all',

      adBadge: false,

      captchaEnabled: false, captchaEngine: 'auto', captchaTrigger: 'manual',
      captchaAutoFind: true, captchaShowHint: true, captchaSlide: true,
      captchaPreciseId: '',

      captchaMathApi: '',
      captchaYunmaToken: '',

      captchaYunmaDev: '',

      captchaApiFast: '', captchaApiPrecise: '',

      selectionSearch: true, selSearchShowTranslate: true, selSearchAlwaysShowOpenLink: false
    },

    pingbiurl: [], pingbikw: [],

    siteScopeList: [],

    captchaWhitelist: [],

    captchaBlacklist: [],

    selSearchEngines: JSON.parse(JSON.stringify(DEFAULT_SEL_ENGINES)),

    selSearchTheme: { mode: 'dark', opacity: 0, glass: false },

    selSearchTransLook: { mode: 'follow', opacity: 0, glass: false },
    selSearchTrans: { engine: 'iciba', auto: false, target: 'zh', deeplKey: '', baiduId: '', baiduKey: '', customUrl: '', customKey: '', proxyUrl: '', forceAutoTarget: true, autoSave: true },

    cloudSync: {
      enabled: false,
      type: 'webdav',

      server: '', username: '', password: '', path: NC_CFG_PATH, protect: false,

      gistToken: '', gistDescription: 'NetClean config backup',

      oauthToken: '', oauthFolder: '/netclean-backups',
      lastSync: 0
    },

    videoDownload: { active: '', sites: [] },

    modifiedAt: 0,

    configVersion: 2
  };

  const FAVICON_API = 'https://favicon.yandex.net/favicon/v2/';

  const NC_FAVICON_CACHE_KEY = 'nc_favicon_cache_v1';
  const NC_FAVICON_TTL = 7 * 24 * 3600 * 1000;
  const NC_FAVICON_NEG_TTL = 3600 * 1000;
  const NC_FAVICON_CACHE_MAX = 200;
  const _ncFaviconMem = new Map();
  const _ncFaviconInflight = new Map();
  function _ncFaviconCacheLoad() {
    try {
      const raw = (typeof GM_getValue === 'function') ? GM_getValue(NC_FAVICON_CACHE_KEY, null) : null;
      if (!raw) return {};
      const o = (typeof raw === 'string') ? JSON.parse(raw) : raw;
      return (o && typeof o === 'object') ? o : {};
    } catch (e) { return {}; }
  }
  function _ncFaviconCacheSave(store) {
    try {
      const keys = Object.keys(store);
      if (keys.length > NC_FAVICON_CACHE_MAX) {
        keys.sort(function (a, b) { return (store[a].ts || 0) - (store[b].ts || 0); });
        for (let i = 0; i < keys.length - NC_FAVICON_CACHE_MAX; i++) delete store[keys[i]];
      }
      if (typeof GM_setValue === 'function') GM_setValue(NC_FAVICON_CACHE_KEY, JSON.stringify(store));
    } catch (e) {}
  }
  function _ncFaviconCacheGet(domain) {
    const now = Date.now();
    const m = _ncFaviconMem.get(domain);
    if (m) {
      if (m.neg ? (now - m.ts < NC_FAVICON_NEG_TTL) : (now - m.ts < NC_FAVICON_TTL)) return m;
      _ncFaviconMem.delete(domain);
    }
    const store = _ncFaviconCacheLoad();
    const e = store[domain];
    if (e) {
      if (e.neg ? (now - e.ts < NC_FAVICON_NEG_TTL) : (now - e.ts < NC_FAVICON_TTL)) {
        _ncFaviconMem.set(domain, e);
        return e;
      }
      delete store[domain];
      _ncFaviconCacheSave(store);
    }
    return null;
  }
  function _ncFaviconCachePut(domain, entry) {
    _ncFaviconMem.set(domain, entry);
    try {
      const store = _ncFaviconCacheLoad();
      store[domain] = entry;
      _ncFaviconCacheSave(store);
    } catch (e) {}
  }
  function _ncFaviconFillWaiters(domain, dataUrl) {
    const list = _ncFaviconInflight.get(domain) || [];
    _ncFaviconInflight.delete(domain);
    list.forEach(function (w) {
      try { if (dataUrl) w.img.src = dataUrl; else w.wrap.style.display = 'none'; } catch (e) {}
    });
  }

  function insertFavicon(parentNode, domain) {
    if (!parentNode || parentNode.querySelector('.adc-favicon-el')) return;

    const cs = getComputedStyle(parentNode);
    if (cs.position === 'static') parentNode.style.position = 'relative';

    const basePL = parseFloat(cs.paddingLeft) || 0;
    parentNode.style.paddingLeft = (basePL / parseFloat(cs.fontSize || 16) + 1.4) + 'em';
    const wrap = document.createElement('span');
    wrap.className = 'adc-favicon-el';
    wrap.style.cssText =
      'position:absolute!important;left:0!important;top:50%!important;' +
      'transform:translateY(-50%)!important;' +
      'display:inline-flex!important;align-items:center!important;justify-content:center!important;' +
      'width:1.05em!important;height:1.05em!important;min-width:1.05em!important;' +
      'line-height:1!important;overflow:hidden!important';
    const img = document.createElement('img');
    img.style.cssText =
      'width:100%!important;height:100%!important;object-fit:contain!important;' +
      'border-radius:2px!important;display:block!important';

    const cached = _ncFaviconCacheGet(domain);
    if (cached) {
      if (cached.neg) { wrap.style.display = 'none'; }
      else { img.src = cached.url; }
    } else if (_ncFaviconInflight.has(domain)) {
      _ncFaviconInflight.get(domain).push({ img: img, wrap: wrap });
    } else {
      _ncFaviconInflight.set(domain, []);
      try {
        try { ncNetLog(FAVICON_API + domain + '?size=32', 'favicon'); } catch (e) {}
        GM_xmlhttpRequest({
          method: 'GET',
          url: FAVICON_API + domain + '?size=32',
          responseType: 'blob',
          timeout: 8000,
          onload: function (r) {
            try {
              if (r.status >= 200 && r.status < 300 && r.response) {
                const objUrl = URL.createObjectURL(r.response);
                img.onload = function () { try { URL.revokeObjectURL(objUrl); } catch (e) {} };
                img.src = objUrl;

                try {
                  if (typeof Blob !== 'undefined' && r.response instanceof Blob) {
                    const fr = new FileReader();
                    fr.onload = function () {
                      try {
                        const du = fr.result ? String(fr.result) : '';
                        if (du) { _ncFaviconCachePut(domain, { url: du, ts: Date.now() }); _ncFaviconFillWaiters(domain, du); }
                        else _ncFaviconFillWaiters(domain, null);
                      } catch (e) { _ncFaviconFillWaiters(domain, null); }
                    };
                    fr.onerror = function () { _ncFaviconFillWaiters(domain, null); };
                    fr.readAsDataURL(r.response);
                  } else { _ncFaviconFillWaiters(domain, null); }
                } catch (e) { _ncFaviconFillWaiters(domain, null); }
              } else {
                _ncFaviconCachePut(domain, { neg: true, ts: Date.now() });
                _ncFaviconFillWaiters(domain, null);
                wrap.style.display = 'none';
              }
            } catch (e) { _ncFaviconFillWaiters(domain, null); wrap.style.display = 'none'; }
          },
          onerror: function () { try { _ncFaviconCachePut(domain, { neg: true, ts: Date.now() }); } catch (e) {} _ncFaviconFillWaiters(domain, null); try { wrap.style.display = 'none'; } catch (e) {} },
          ontimeout: function () { try { _ncFaviconCachePut(domain, { neg: true, ts: Date.now() }); } catch (e) {} _ncFaviconFillWaiters(domain, null); try { wrap.style.display = 'none'; } catch (e) {} }
        });
      } catch (e) { _ncFaviconInflight.delete(domain); try { wrap.style.display = 'none'; } catch (e2) {} }
    }
    wrap.appendChild(img);
    parentNode.appendChild(wrap);
    return wrap;
  }

  let _configCache = undefined;

  function deepMerge(base, over) {
    if (over === undefined || over === null) return JSON.parse(JSON.stringify(base));
    if (typeof over !== 'object') return over;
    if (Array.isArray(base) || Array.isArray(over)) return JSON.parse(JSON.stringify(over));
    const out = {};
    const keys = new Set([].concat(Object.keys(base || {}), Object.keys(over || {})));
    keys.forEach(function(k) {
      if (base && typeof base[k] === 'object' && base[k] !== null && !Array.isArray(base[k]) &&
          over && typeof over[k] === 'object' && over[k] !== null && !Array.isArray(over[k])) {
        out[k] = deepMerge(base[k], over[k]);
      } else if (over && Object.prototype.hasOwnProperty.call(over, k)) {
        out[k] = (over[k] !== null && typeof over[k] === 'object' && !Array.isArray(over[k]))
          ? JSON.parse(JSON.stringify(over[k])) : over[k];
      } else {
        out[k] = (base && typeof base[k] === 'object' && !Array.isArray(base[k]))
          ? JSON.parse(JSON.stringify(base[k])) : base[k];
      }
    });
    return out;
  }

  function sanitizeEngine(e) {
    if (!e || typeof e !== 'object') return null;
    if (e.id == null || String(e.id) === '') return null;
    const o = {
      id: String(e.id), name: e.name == null ? '' : String(e.name),
      icon: e.icon != null ? String(e.icon) : '',
      url: e.url ? String(e.url) : '',
      enabled: e.enabled !== false,
      order: Number(e.order) || 999
    };
    if (e.onlyURL) o.onlyURL = true;
    if (e.action) o.action = String(e.action);
    return o;
  }

  function ncNormalizeImportedConfig(cfg) {
    try {
      if (cfg && Array.isArray(cfg.selSearchEngines)) {
        const before = cfg.selSearchEngines.length;
        const clean = cfg.selSearchEngines.map(sanitizeEngine).filter(Boolean);
        cfg.selSearchEngines = clean;
        if (clean.length !== before) dbg('[NetClean] 导入配置：搜索引擎清单已过滤 ' + (before - clean.length) + ' 条损坏条目');
      }
    } catch (e) { dbg('[NetClean] 导入配置归一化失败（忽略）', e); }
    return cfg;
  }

  function _ncCfgValid(c) {
    return !!(c && typeof c === 'object' && !Array.isArray(c)
      && c.baidu && typeof c.baidu === 'object' && !Array.isArray(c.baidu));
  }
  function getConfig() {
    if (_configCache !== undefined) return _configCache;
    let raw = null;
    let recovered = false;
    let rawWasString = false;
    try { raw = GM_getValue('allconfig'); } catch (e) { raw = null; }
    if (typeof raw === 'string') { rawWasString = true; try { raw = JSON.parse(raw); } catch (e) { raw = null; } }
    let cfg = null;
    try { if (_ncCfgValid(raw)) cfg = deepMerge(DEFAULT_CONFIG, raw); } catch (e) { cfg = null; }
    if (!cfg) {
      try {
        const list = GM_getValue('configHistory', []);
        if (Array.isArray(list)) {
          for (let i = 0; i < list.length; i++) {
            try {
              const snap = list[i] && list[i].data ? JSON.parse(list[i].data) : null;
              if (_ncCfgValid(snap)) { cfg = deepMerge(DEFAULT_CONFIG, snap); recovered = true; dbg('[NetClean] 配置损坏，已从历史快照恢复'); break; }
            } catch (e) {}
          }
        }
      } catch (e) {}
    }
    if (!cfg) cfg = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
    _configCache = cfg;

    try { _configPersistedSnapshot = JSON.stringify(cfg); } catch (e) { _configPersistedSnapshot = ''; }
    if (!raw || recovered || rawWasString) { try { GM_setValue('allconfig', cfg); } catch (e) {} }
    return cfg;
  }

  const CONFIG_HISTORY_MAX = 8;
  let _configPersistedSnapshot = '';
  function _pushConfigHistory(prevSnapshot, label) {
    try {
      if (!prevSnapshot || typeof prevSnapshot !== 'string') return;
      const prevArr = GM_getValue('configHistory', []);
      const list = Array.isArray(prevArr) ? prevArr : [];
      if (list.length && list[0] && list[0].data === prevSnapshot) return;
      list.unshift({ at: Date.now(), label: label || '', data: prevSnapshot });
      GM_setValue('configHistory', list.slice(0, CONFIG_HISTORY_MAX));
    } catch (e) {

      dbg('[NetClean] 配置历史写入失败（回滚功能将不可用）', e);
    }
  }
  function getConfigHistory() {
    try { const a = GM_getValue('configHistory', []); return Array.isArray(a) ? a : []; } catch (e) { return []; }
  }
  function clearConfigHistory() { try { GM_setValue('configHistory', []); } catch (e) {} }

  function rollbackConfigTo(at) {
    const list = getConfigHistory();
    const hit = list.filter(h => h && h.at === at)[0];
    if (!hit) return { ok: false, msg: '该历史记录已不存在' };
    let parsed = null;
    try { parsed = JSON.parse(hit.data); } catch (e) { return { ok: false, msg: '历史快照已损坏' }; }
    if (!parsed || typeof parsed !== 'object' || !parsed.baidu) return { ok: false, msg: '历史快照格式不正确' };

    try { if (_configPersistedSnapshot) _pushConfigHistory(_configPersistedSnapshot, '回滚前自动备份'); } catch (e) {}
    const restored = deepMerge(DEFAULT_CONFIG, parsed);
    _configCache = restored;
    _flushConfigNow();
    try { scheduleCloudSyncUp(); } catch (e) {}
    return { ok: true, msg: '已回滚到 ' + new Date(at).toLocaleString() + ' 的配置' };
  }

  let _writeTimer = null;
  function _flushConfigNow() {

    if (!_configCache || typeof _configCache !== 'object') return;
    if (_writeTimer) { clearTimeout(_writeTimer); _writeTimer = null; }
    try {
      const serialized = JSON.stringify(_configCache);

      if (_configPersistedSnapshot && _configPersistedSnapshot !== serialized) {
        _pushConfigHistory(_configPersistedSnapshot, '');
      }
      GM_setValue('allconfig', _configCache);
      _configPersistedSnapshot = serialized;
    } catch (e) { console.error('[NetClean] 配置落盘失败（用户改动可能丢失）', e); }
  }
  function flushConfig() { _flushConfigNow(); }

  try {
    const _flushOnHide = function () {
      try {

        let ae = document.activeElement;
        while (ae && ae.shadowRoot && ae.shadowRoot.activeElement) ae = ae.shadowRoot.activeElement;
        if (ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)) {
          try { ae.dispatchEvent(new Event('change', { bubbles: true })); } catch (e) {}
        }
      } catch (e) {}
      try { flushConfig(); } catch (e) {}

      try {
        const c = getConfig();
        const cs = c && c.cloudSync;
        if (cs && cs.enabled && Number(c.modifiedAt || 0) > Number(cs.lastSync || 0)) {
          cloudSyncUp(true).catch(function () {});
        }
      } catch (e) {}
    };
    window.addEventListener('pagehide', _flushOnHide);
    window.addEventListener('beforeunload', _flushOnHide);
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') _flushOnHide(); });
  } catch (e) {}

  try {
    if (typeof GM_addValueChangeListener === 'function') {
      GM_addValueChangeListener('allconfig', function (name, oldValue, newValue, remote) {
        if (!remote || !newValue || typeof newValue !== 'object') return;
        try {
          _configCache = newValue;
          _configPersistedSnapshot = JSON.stringify(newValue);
        } catch (e) {}
      });
    }
  } catch (e) {}
  function writeConfig(cfg, skipSync) {
    _configCache = cfg;
    if (_writeTimer) clearTimeout(_writeTimer);
    _writeTimer = setTimeout(_flushConfigNow, 400);
    if (!skipSync) scheduleCloudSyncUp();
  }

  let _panelSr = null;
  let _panelSyncTimer = null;

  function ncSyncPanelFromCfg(keys) {
    const sr = _panelSr;
    if (!sr) return;
    let cfg = null;
    try { cfg = getScriptCfg(); } catch (e) { return; }
    const only = (keys && keys.length) ? keys : null;
    let ae = null;
    try { ae = sr.activeElement; } catch (e) {}
    Array.prototype.forEach.call(sr.querySelectorAll('.zk-set-row[data-key]'), function (row) {
      const k = row.getAttribute('data-key');
      if (only && only.indexOf(k) < 0) return;
      const v = cfg[k];
      const cb = row.querySelector('input[type=checkbox]');
      if (cb) { if (cb !== ae) cb.checked = !!v; return; }
      const rng = row.querySelector('input[type=range]');
      if (rng) {
        if (rng === ae) return;
        const num = k === 'videoSpeed' ? (parseFloat(v) || 1) : parseFloat(v);
        rng.value = k === 'videoSpeed' ? ncVideoSpeedToSlider(num) : num;
        const lab = row.querySelector('.zk-set-range-val');
        if (lab) lab.textContent = k === 'videoSpeed' ? ncVideoSpeedLabel(num) : String(num);
        return;
      }
      const sel = row.querySelector('select');
      if (sel) {
        const want = String(v == null ? '' : v);
        if (sel.value !== want) sel.value = want;
        const wrap = sel.closest('.zk-sel');
        if (wrap && typeof wrap._ncSync === 'function') { try { wrap._ncSync(); } catch (e) {} }
        return;
      }

      const inp = row.querySelector('input[type=text],input[type=number],input:not([type])');
      if (inp && inp !== ae) {
        const want = String(v == null ? '' : v);
        if (inp.value !== want) inp.value = want;
      }
    });
  }

  function ncSchedulePanelSync() {
    if (!_panelSr || _panelSyncTimer) return;
    _panelSyncTimer = setTimeout(function () { _panelSyncTimer = null; try { ncSyncPanelFromCfg(); } catch (e) {} }, 120);
  }

  function ncAlphaToTrans(a) { const v = (a == null ? 0 : Number(a)); return Math.max(0, Math.min(100, Math.round(v * 100))); }
  function ncTransToAlpha(t) { const v = Number(t); return Math.max(0, Math.min(1, (isFinite(v) ? v : 0) / 100)); }
  function setConfig(cfg, skipSync) {
    cfg.modifiedAt = Date.now();
    writeConfig(cfg, skipSync);

    try { ncSchedulePanelSync(); } catch (e) {}
  }

  function getScriptCfg() { return getConfig().baidu; }

  let _I18N = null;
  function getI18N() {
    if (_I18N) return _I18N;
  _I18N = {

    'menu.panel':          { 'zh-CN': '⚙️ 打开控制面板' },
    'menu.rescue':         { 'zh-CN': '🔍 本页为什么没净化？' },
    'menu.feedbackCopy':   { 'zh-CN': '🐞 复制诊断报告' },

    'menu.pauseOn':        { 'zh-CN': '⏸️ 暂停全部网站净化' },
    'menu.pauseOff':       { 'zh-CN': '▶️ 恢复全部网站净化' },

    'floatEntry.title':    { 'zh-CN': '控制面板｜拖动调整位置｜长按隐藏（刷新恢复）' },
    'floatEntry.hidden':   { 'zh-CN': '移动端浮钮已隐藏，刷新页面后恢复' },
    'panel.title':         { 'zh-CN': '⚙️ 控制面板' },
    'panel.search':        { 'zh-CN': '搜索设置' },
    'panel.searchPh':      { 'zh-CN': '搜索设置项…' },
    'panel.clear':         { 'zh-CN': '清除' },
    'panel.clearAria':     { 'zh-CN': '清除搜索' },
    'panel.autoSaveTip':   { 'zh-CN': '所有开关和输入修改后自动保存，无需手动点击' },
    'panel.allOn':         { 'zh-CN': '全部开启' },
    'panel.helpTip':       { 'zh-CN': '功能说明' },
    'panel.langTip':       { 'zh-CN': '切换面板与提示文字的语言（油猴菜单项需刷新页面后生效）' },

    'ui.lang':             { 'zh-CN': '语言' },
    'ui.theme':            { 'zh-CN': '主题' },
    'ui.themeTip':         { 'zh-CN': '切换控制面板配色：白天 ⇄ 夜间' },
    'ui.themeNow':         { 'zh-CN': '（当前：{v}）' },
    'ui.themeLight':       { 'zh-CN': '白天' },
    'ui.themeDark':        { 'zh-CN': '夜间' },
    'ui.themeAuto':        { 'zh-CN': '跟随系统' },

    'panel.closeTip':      { 'zh-CN': '关闭面板（Esc）' },
    'panel.toTop':         { 'zh-CN': '回到顶部' },
    'panel.kbdHint':       { 'zh-CN': 'Tab 在面板内移动焦点 · Esc 关闭面板 · Ctrl+Shift+A 打开面板' },
    'legal.ack':           { 'zh-CN': '我已阅读并知晓上述使用条款与免责声明' },
    'legal.readTitle':     { 'zh-CN': '⚠ 使用条款与免责声明（请阅读后勾选确认）' },
    'ui.followTitle':      { 'zh-CN': '划词搜索条要跟着变吗？' },
    'ui.followDesc':       { 'zh-CN': '控制面板已切换配色。划词工具条和翻译面板目前保持原样，可以让它跟着一起变。' },
    'ui.followDescDark':   { 'zh-CN': '控制面板已切换到「夜间」。划词工具条和翻译面板目前仍是浅色，要不要一起变深？' },
    'ui.followDescLight':  { 'zh-CN': '控制面板已切换到「白天」。划词工具条和翻译面板目前仍是深色，要不要一起变浅？' },
    'ui.followNever':      { 'zh-CN': '不再提示（以后自动跟随控制面板）' },
    'ui.followNo':         { 'zh-CN': '保持原样' },
    'ui.followYes':        { 'zh-CN': '一起跟随' },

    'sel.srcLabel':        { 'zh-CN': '原文' },
    'sel.expandSrc':      { 'zh-CN': '展开原文' },
    'sel.collapseSrc':    { 'zh-CN': '收起原文' },
    'sel.expandTrans':    { 'zh-CN': '展开译文' },
    'sel.collapseTrans':  { 'zh-CN': '收起译文' },
    'toast.needReload':    { 'zh-CN': '，刷新后生效' },
    'toast.opening':       { 'zh-CN': '正在打开云备份管理…' },
    'toast.openFailed':    { 'zh-CN': '打开失败：' },
    'toast.notAccepted':   { 'zh-CN': '脚本本次未启用；刷新页面可重新查看并同意使用条款' },
    'toast.updated':       { 'zh-CN': '✨ 全网净化大师已更新至 v{ver}（控制面板 → 关于 查看新功能）' },
    'toast.langSwitched':  { 'zh-CN': '界面语言已切换，油猴菜单项需刷新页面后生效' },
    'diag.selTitle':        { 'zh-CN': '选择器体检' },
    'diag.selEmpty':        { 'zh-CN': '本站暂无注册选择器（当前站不在体检覆盖内）' },
    'diag.selNote':         { 'zh-CN': '0 命中不一定是失效，也可能本页没有这类元素，仅供排查参考。' },
    'diag.selHits':         { 'zh-CN': '命中 {n} 个' },
    'diag.selMiss':         { 'zh-CN': '0 个（可能失效）' },
    'diag.selCopy':         { 'zh-CN': '复制诊断信息' },
    'diag.selCopied':       { 'zh-CN': '诊断信息已复制' },

    'netlog.title':         { 'zh-CN': '外部请求（本次会话）' },
    'netlog.empty':         { 'zh-CN': '本次会话尚未对外发过请求' },
    'netlog.note':          { 'zh-CN': '仅记录本次会话、不落盘；只记去向域名与次数，不含请求内容。' },
    'netlog.on':            { 'zh-CN': '开启' },
    'netlog.off':           { 'zh-CN': '关闭' },
    'netlog.configured':    { 'zh-CN': '已配置' },
    'netlog.unconfigured':  { 'zh-CN': '未配置' },
    'netlog.manual':        { 'zh-CN': '手动触发' },
    'netlog.tag.favicon':   { 'zh-CN': '网站图标' },
    'netlog.tag.baiduLink': { 'zh-CN': '百度跳转解析' },
    'netlog.tag.translate': { 'zh-CN': '翻译/词典' },
    'netlog.tag.captcha':   { 'zh-CN': '验证码识别' },
    'netlog.tag.cloud':     { 'zh-CN': '云同步/备份' },
    'netlog.tag.icon':      { 'zh-CN': '图标本地化' }
,
    'panel.add': { 'zh-CN': '添加' },
    'panel.apiGuide': { 'zh-CN': '如何获取' },
    'panel.reset1x': { 'zh-CN': '恢复 1x 正常倍速' },
    'panel.recommended': { 'zh-CN': '本站推荐' },
    'panel.recGeneric': { 'zh-CN': '本站暂无专属功能，先看看通用项' },
    'panel.recHint': { 'zh-CN': '点一行跳到对应设置，开关可直接切换' },
    'cat.adblock': { 'zh-CN': '净化增强' },
    'cat.captcha': { 'zh-CN': '验证码识别' },
    'cat.selsearch': { 'zh-CN': '划词搜索' },
    'cat.videodl': { 'zh-CN': '视频下载' },
    'cat.perf': { 'zh-CN': '性能与高级' },
    'cat.lists': { 'zh-CN': '名单管理' },
    'cat.shortcuts': { 'zh-CN': '快捷键' },
    'cat.cloud': { 'zh-CN': '配置同步' },
    'cat.about': { 'zh-CN': '关于' },
    'cat.server': { 'zh-CN': '服务器地址' },
    'cat.username': { 'zh-CN': '用户名' },
    'cat.password': { 'zh-CN': '密码 / 应用密码' },
    'cat.path': { 'zh-CN': '远程路径' },
    'cat.protect': { 'zh-CN': '密码保护（XOR 加密）' },
    'item.t.kgpingbis': { 'zh-CN': '被动去广告' },
    'item.t.contentBlock': { 'zh-CN': '关键词/网址内容屏蔽' },
    'item.t.customSelectors': { 'zh-CN': '自定义选择器规则' },
    'item.d.customSelectors': { 'zh-CN': '补充要隐藏的元素选择器（分号或换行分隔，也可写完整 CSS 规则）' },
    'item.t.kgpingbiiframe': { 'zh-CN': '禁用第三方 iframe' },
    'item.t.kgbaidued': { 'zh-CN': '百度广告过滤' },
    'item.t.kggoogleed': { 'zh-CN': 'Google 广告过滤' },
    'item.t.kg360ed': { 'zh-CN': '360 广告过滤' },
    'item.t.kgbinged': { 'zh-CN': 'Bing 广告过滤' },
    'item.t.kgyandexed': { 'zh-CN': 'Yandex 广告过滤' },
    'item.t.baiducss': { 'zh-CN': '百度卡片式美化' },
    'item.t.googlecss': { 'zh-CN': 'Google 卡片美化' },
    'item.t.bingcss': { 'zh-CN': 'Bing 卡片美化' },
    'item.t.yandexcss': { 'zh-CN': 'Yandex 卡片美化' },
    'item.t.so360css': { 'zh-CN': '360 卡片美化' },
    'item.t.baidulogo': { 'zh-CN': '搜索结果网站图标' },
    'item.t.baidulianjie': { 'zh-CN': '链接直达优化' },
    'item.t.baiduhot': { 'zh-CN': '隐藏热搜 / AI 栏' },
    'item.t.googleAI': { 'zh-CN': '隐藏 AI 概述' },
    'item.t.bingAI': { 'zh-CN': '隐藏 Bing Copilot' },
    'item.t.baidueye': { 'zh-CN': '护眼模式' },
    'item.t.baidueyecolor': { 'zh-CN': '护眼色' },
    'item.t.baidueyestrength': { 'zh-CN': '护眼强度' },
    'item.t.baidueyeScheduleEnabled': { 'zh-CN': '护眼时间表' },
    'item.t.baidueyeScheduleOn': { 'zh-CN': '开始时间' },
    'item.t.baidueyeScheduleOff': { 'zh-CN': '结束时间' },

    'item.t.baidueyeSunAuto': { 'zh-CN': '日出日落自动开关' },
    'item.t.baidueyeLat': { 'zh-CN': '纬度（日出日落）' },
    'item.t.baidueyeLon': { 'zh-CN': '经度（日出日落）' },
    'item.t.baidueyeFade': { 'zh-CN': '渐变过渡' },
    'item.t.biliDanmaku': { 'zh-CN': 'B站弹幕过滤' },
    'item.t.biliDanmakuKeywords': { 'zh-CN': '弹幕过滤词' },
    'item.t.zhihuLowQuality': { 'zh-CN': '知乎低质量回答过滤' },
    'item.t.zhihuLQMinLen': { 'zh-CN': '最短字数' },
    'item.t.zhihuLQMinUpvotes': { 'zh-CN': '最少赞同' },
    'item.t.zhihuLQHideFolded': { 'zh-CN': '隐藏已折叠回答' },
    'item.t.zhihuLQWhitelist': { 'zh-CN': '保留名单（作者/关键词）' },
    'item.t.weiboTimeline': { 'zh-CN': '微博时间线清理' },
    'item.t.weiboTimelineHidePromo': { 'zh-CN': '过滤推广/广告' },
    'item.t.weiboTimelineHideDup': { 'zh-CN': '过滤重复推荐' },
    'item.t.videoPip': { 'zh-CN': '视频画中画' },
    'item.t.videoLoop': { 'zh-CN': '视频循环播放' },
    'item.t.videoShot': { 'zh-CN': '视频截图' },
    'item.t.videoVolMemory': { 'zh-CN': '音量记忆' },
    'item.t.baidumenu': { 'zh-CN': '页面快捷入口' },
    'item.t.kgyoued': { 'zh-CN': 'YouTube / 优酷 / 腾讯 广告过滤' },
    'item.t.kgbilied': { 'zh-CN': 'B站广告过滤' },
    'item.t.haokanPauseAd': { 'zh-CN': '好看视频暂停广告' },
    'item.t.kgtwied': { 'zh-CN': 'Twitter / X 推广过滤' },
    'item.t.ytpRotate': { 'zh-CN': 'YouTube 旋转 / 翻转' },
    'item.t.kgbiliQuality': { 'zh-CN': 'B站画质解锁' },
    'item.t.kgbiliLogin': { 'zh-CN': 'B站绕过登录' },
    'item.t.biliComments': { 'zh-CN': 'B站未登录评论' },
    'item.t.biliNoPause': { 'zh-CN': 'B站防自动暂停' },
    'item.t.biliHomeRefresh': { 'zh-CN': 'B站首页刷新免登录' },
    'item.t.biliLiveQuality': { 'zh-CN': 'B站直播最高画质' },
    'item.t.biliMobile': { 'zh-CN': 'B站移动端优化' },
    'item.t.kgyoumv': { 'zh-CN': 'YouTube 视频下载' },
    'item.t.kgtwimv': { 'zh-CN': 'Twitter / X 视频下载' },
    'item.t.kgzhihued': { 'zh-CN': '知乎广告 + 登录弹窗' },
    'item.t.kgdoubaned': { 'zh-CN': '豆瓣广告 + 登录墙' },
    'item.t.kgweiboed': { 'zh-CN': '微博广告过滤' },
    'item.t.kgweixined': { 'zh-CN': '微信公号广告过滤' },
    'item.t.csdnAd': { 'zh-CN': 'CSDN 广告过滤' },
    'item.t.xhsclean': { 'zh-CN': '小红书广告清理' },
    'item.t.juejinclean': { 'zh-CN': '掘金广告清理' },
    'item.t.sfclean': { 'zh-CN': '思否广告清理' },
    'item.t.csdnLink': { 'zh-CN': 'CSDN 外链直达' },
    'item.t.csdnExpand': { 'zh-CN': 'CSDN 自动展开' },
    'item.t.csdnClean': { 'zh-CN': 'CSDN 纯净阅读' },
    'item.t.kgweibomv': { 'zh-CN': '微博视频下载' },
    'item.t.pojieSignIn': { 'zh-CN': '吾爱破解自动签到' },
    'item.t.captchaEnabled': { 'zh-CN': '启用验证码识别' },
    'item.t.captchaTrigger': { 'zh-CN': '触发方式' },
    'item.t.captchaEngine': { 'zh-CN': '识别引擎' },
    'item.t.captchaApiFast': { 'zh-CN': '极速接口地址' },
    'item.t.captchaApiPrecise': { 'zh-CN': '精准接口地址' },
    'item.t.captchaPreciseId': { 'zh-CN': '精准引擎识别码' },
    'item.t.captchaYunmaToken': { 'zh-CN': '算术验证码 Token' },
    'item.t.captchaYunmaDev': { 'zh-CN': '开发者标识（可选）' },
    'item.t.captchaAutoFind': { 'zh-CN': '自动查找验证码' },
    'item.t.captchaShowHint': { 'zh-CN': '显示提示条' },
    'item.t.captchaSlide': { 'zh-CN': '滑动验证码' },
    'item.t.selectionSearch': { 'zh-CN': '启用划词搜索' },
    'item.t.selSearchShowTranslate': { 'zh-CN': '显示翻译按钮' },
    'item.t.selSearchTransAuto': { 'zh-CN': '自动翻译' },
    'item.t.selSearchAlwaysShowOpenLink': { 'zh-CN': '打开链接按钮常驻' },

    'item.t.siteScopeMode': { 'zh-CN': '生效范围' },
    'item.t.darkMode': { 'zh-CN': '暗黑模式' },
    'item.t.cleanCopy': { 'zh-CN': '干净复制' },
    'item.t.adStats': { 'zh-CN': '广告拦截统计' },
    'item.t.adBadge': { 'zh-CN': '右下角拦截计数角标' },
    'item.t.shortcutPanel': { 'zh-CN': '打开控制面板' },
    'item.t.shortcutPause': { 'zh-CN': '暂停/恢复净化' },
    'item.t.shortcutYtp': { 'zh-CN': '旋转快捷键' },
    'item.d.kgpingbis': { 'zh-CN': '通用算法扫描悬浮/弹窗牛皮癣广告；作用范围可选：仅已知站点（默认，轻）/ 全站（更重，慎开）/ 关闭' },
    'item.d.contentBlock': { 'zh-CN': '按你设定的关键词/网址统一屏蔽搜索结果与社区内容（覆盖范围随版本补充，清单见更新日志）。' },
    'item.d.kgpingbiiframe': { 'zh-CN': '屏蔽来自其他域名的内嵌框架，阻断联盟广告与跟踪' },
    'item.d.kgbaidued': { 'zh-CN': '过滤百度搜索系全站广告（含知道 / 百科 / 文库 / 贴吧）' },
    'item.d.kggoogleed': { 'zh-CN': '过滤 Google 搜索广告' },
    'item.d.kg360ed': { 'zh-CN': '过滤 360 搜索及子站广告' },
    'item.d.kgbinged': { 'zh-CN': '过滤 Bing 搜索广告' },
    'item.d.kgyandexed': { 'zh-CN': '过滤 Yandex 搜索广告' },
    'item.d.baiducss': { 'zh-CN': '百度搜索结果现代卡片式布局' },
    'item.d.googlecss': { 'zh-CN': 'Google 搜索结果现代卡片式布局' },
    'item.d.bingcss': { 'zh-CN': 'Bing 搜索结果现代卡片式布局' },
    'item.d.yandexcss': { 'zh-CN': 'Yandex 搜索结果现代卡片式布局' },
    'item.d.so360css': { 'zh-CN': '360 搜索结果现代卡片式布局' },
    'item.d.baidulogo': { 'zh-CN': '在搜索结果中显示网站 favicon' },
    'item.d.baidulianjie': { 'zh-CN': '跳过百度跳转链接，直达原始网页' },
    'item.d.baiduhot': { 'zh-CN': '隐藏百度热搜推荐和 AI 辅助侧边栏' },
    'item.d.googleAI': { 'zh-CN': '隐藏 Google AI Overview' },
    'item.d.bingAI': { 'zh-CN': '隐藏 Bing 搜索页的 AI / Copilot 侧边栏与深度搜索区' },
    'item.d.baidueye': { 'zh-CN': '全站护眼蒙版（视觉柔和）+ 20-20-20 休息提醒' },
    'item.d.baidueyecolor': { 'zh-CN': '选预设暖色调（Kindle/Night Shift 风格）或用取色器自定义' },
    'item.d.baidueyestrength': { 'zh-CN': '护眼蒙版深浅：柔和不刺眼，增强更暖画面（视觉柔和更强）' },
    'item.d.baidueyeScheduleEnabled': { 'zh-CN': '按起止时间自动开关护眼模式（如 07:00–22:00 日间开、夜间关），开启后时间表接管手动开关' },
    'item.d.baidueyeScheduleOn': { 'zh-CN': '护眼模式自动开启时间（HH:MM，24 小时制）' },
    'item.d.baidueyeScheduleOff': { 'zh-CN': '护眼模式自动关闭时间（HH:MM，24 小时制）' },

    'item.d.baidueyeSunAuto': { 'zh-CN': '按日出日落自动开关护眼模式：日落后自动开、日出后自动关；经纬度留空时按本机时区估算' },
    'item.d.baidueyeLat': { 'zh-CN': '纬度（-90 ~ 90，如 31.23）；留空则按本机时区估算日出日落' },
    'item.d.baidueyeLon': { 'zh-CN': '经度（-180 ~ 180，如 121.47）；留空则按本机时区估算日出日落' },
    'item.d.baidueyeFade': { 'zh-CN': '护眼开关时色温/透明度 0.6 秒平滑过渡，不刺眼' },
    'item.d.biliDanmaku': { 'zh-CN': '按关键词/正则过滤 B站弹幕（仅 DOM 渲染的弹幕行；Canvas 弹幕请配合 B站自带屏蔽词）' },
    'item.d.biliDanmakuKeywords': { 'zh-CN': '弹幕过滤词：换行/分号/逗号分隔；/正则/ 或 /正则/i 为正则匹配' },
    'item.d.zhihuLowQuality': { 'zh-CN': '隐藏低质量回答：短回答且低赞，或已折叠且低赞；顶部有恢复条，可一键恢复' },
    'item.d.zhihuLQMinLen': { 'zh-CN': '正文少于该字数才算短回答（默认 30 字）' },
    'item.d.zhihuLQMinUpvotes': { 'zh-CN': '赞同少于该数才算低赞（默认 5；支持 1.2万 / 1.2k 换算）' },
    'item.d.zhihuLQHideFolded': { 'zh-CN': '已被知乎折叠且低赞的回答也隐藏（默认关）' },
    'item.d.zhihuLQWhitelist': { 'zh-CN': '保留名单：作者名或正文命中即永不隐藏；换行/分号/逗号分隔，支持 /正则/' },
    'item.d.weiboTimeline': { 'zh-CN': '清理微博时间线：过滤推广/广告与重复推荐内容' },
    'item.d.weiboTimelineHidePromo': { 'zh-CN': '隐藏带「推广 / 广告 / 热推」徽章或广告容器的微博' },
    'item.d.weiboTimelineHideDup': { 'zh-CN': '隐藏与前面已出现微博正文相同的重复推荐（首条保留）' },
    'item.d.videoPip': { 'zh-CN': '页面有视频时在角落显示「画中画」按钮，点按切入/退出画中画' },
    'item.d.videoLoop': { 'zh-CN': '全站视频循环播放（新加载的视频也自动循环）' },
    'item.d.videoShot': { 'zh-CN': '页面有视频时在角落显示「截图」按钮，点按把当前帧存为 PNG' },
    'item.d.videoVolMemory': { 'zh-CN': '跨页记住上次音量：打开新页面视频时自动恢复上次音量' },

    'videoEnh.pip': { 'zh-CN': '画中画' },
    'videoEnh.shot': { 'zh-CN': '截图' },
    'videoEnh.shotOk': { 'zh-CN': '截图已下载' },
    'videoEnh.shotFail': { 'zh-CN': '截图失败：该视频不允许跨域读取画面' },
    'videoEnh.pipFail': { 'zh-CN': '画中画失败：该视频不支持画中画' },
    'videoEnh.noVideo': { 'zh-CN': '当前页面没有可截图的视频' },
    'item.d.baidumenu': { 'zh-CN': '在百度页面显示控制面板入口' },
    'item.d.kgyoued': { 'zh-CN': '自动跳过三家平台的贴片广告（同一开关，同时覆盖三家）' },
    'item.d.kgbilied': { 'zh-CN': '过滤 B站推广卡片、直播广告、小火箭广告' },
    'item.d.haokanPauseAd': { 'zh-CN': '自动关闭好看视频暂停时弹出的联盟暂停广告' },
    'item.d.kgtwied': { 'zh-CN': '隐藏推广推文' },
    'item.d.ytpRotate': { 'zh-CN': '嵌入旋转 / 翻转 / 填充工具栏（普通视频 + Shorts）' },
    'item.d.kgbiliQuality': { 'zh-CN': '未登录状态解锁 1080P 画质选项' },
    'item.d.kgbiliLogin': { 'zh-CN': '关闭登录弹窗和"请登录后观看"提示' },
    'item.d.biliComments': { 'zh-CN': '未登录也能看视频评论：最热/最新，无限加载，只读不发言' },
    'item.d.biliNoPause': { 'zh-CN': '拦住未登录自动暂停和登录弹窗；自己点的暂停照常生效' },
    'item.d.biliHomeRefresh': { 'zh-CN': '未登录时首页下拉刷新不再要求登录' },
    'item.d.biliLiveQuality': { 'zh-CN': '进直播间自动切最高画质；手动换后 5 分钟内不干预' },
    'item.d.biliMobile': { 'zh-CN': '手机网页端：去掉登录催促和下载横幅，恢复倍速按钮' },
    'item.d.kgyoumv': { 'zh-CN': '播放器工具栏添加下载按钮，跳转设置页所选站点并预填链接' },
    'item.d.kgtwimv': { 'zh-CN': '在推文视频旁添加下载按钮' },
    'item.d.kgzhihued': { 'zh-CN': '过滤知乎广告、关闭登录弹窗并重定向登录页' },
    'item.d.kgdoubaned': { 'zh-CN': '过滤广告并关闭登录弹窗' },
    'item.d.kgweiboed': { 'zh-CN': '过滤微博信息流广告' },
    'item.d.kgweixined': { 'zh-CN': '过滤微信公众文章里插入的广告和推广' },
    'item.d.csdnAd': { 'zh-CN': '去除 CSDN 广告和登录弹窗' },
    'item.d.xhsclean': { 'zh-CN': '清理信息流推广、侧栏广告与登录墙' },
    'item.d.juejinclean': { 'zh-CN': '清理掘金信息流与侧栏广告' },
    'item.d.sfclean': { 'zh-CN': '清理思否广告位与登录墙' },
    'item.d.csdnLink': { 'zh-CN': '跳过 CSDN 外链重定向' },
    'item.d.csdnExpand': { 'zh-CN': '自动展开全文和代码块' },
    'item.d.csdnClean': { 'zh-CN': '隐藏侧边栏，文章居中显示' },
    'item.d.kgweibomv': { 'zh-CN': '在微博视频旁添加下载按钮' },
    'item.d.pojieSignIn': { 'zh-CN': '进入吾爱破解论坛后自动完成每日签到' },
    'item.d.captchaEnabled': { 'zh-CN': '总开关。默认关闭，按需开启；关闭后本页所有设置均不生效。⚠ 免责声明：本分组所接 OCR / 验证码识别服务（含极速 / 精准 / 云码）均为第三方提供，与本脚本无隶属或合作关系；填写接口后，验证码图片与识别码会发送至你所填写的服务器，请仅使用你信任的服务并自行保管账号凭证；脚本不内置任何接口、不收取任何费用，亦不对第三方服务做任何担保。' },
    'item.d.captchaTrigger': { 'zh-CN': '手动：点悬浮「识」按钮才扫描（零常驻开销，推荐）；白名单：仅下方名单站点自动扫描；全局：全站常驻扫描（最耗性能，不推荐）。' },
    'item.d.captchaEngine': { 'zh-CN': '自动：极速接口优先，失败后回退精准；极速：免识别码，但需填写下方接口地址（数英/算术）；精准：需下方识别码（支持滑块）。' },
    'item.d.captchaApiFast': { 'zh-CN': '「极速」引擎调用的服务地址。留空 = 极速引擎直接跳过，不向任何外部服务器发送数据。请自行搭建或选用可信 OCR 服务后填写；验证码图片将上传至该地址。脚本不内置任何服务商，点右侧「如何获取」查看可选服务与填写方式。' },
    'item.d.captchaApiPrecise': { 'zh-CN': '「精准」引擎（含滑块）调用的服务地址。留空 = 精准引擎直接跳过。填写后验证码图片、识别码与当前网页网址会发送给该服务器；脚本不内置任何服务商，点右侧「如何获取」可在文档里挑一个可用接口。' },
    'item.d.captchaPreciseId': { 'zh-CN': '仅「精准 / 自动」模式需要，由你所填写的接口服务方提供（位数见该服务说明）。留空则精准模式跳过识别。' },
    'item.d.captchaYunmaToken': { 'zh-CN': '仅「算术验证码」需要（如「3+5=?」图片）。需你自备支持算术图的 OCR 服务 Token（多为按次计费），脚本不内置任何服务商；点右侧「如何获取」查看可选服务。留空则算术图跳过识别。' },
    'item.d.captchaYunmaDev': { 'zh-CN': '你所选识别服务后台的「开发者标识」，用于把调用归属到你的账号。可选，留空则请求不带该标识（由服务方自行归属），不影响识别功能。具体字段名见文档里对应服务的说明。' },
    'item.d.captchaAutoFind': { 'zh-CN': '无手动规则时，按属性关键词（code/captcha/yzm…）自动定位验证码与输入框并填充。' },
    'item.d.captchaShowHint': { 'zh-CN': '顶部灰条显示识别状态（识别中 / 完成 / 错误）。' },
    'item.d.captchaSlide': { 'zh-CN': '启用滑动拼图 / 滑块行为验证码的自动识别与拖拽。需「精准引擎 + 识别码」。' },
    'item.d.selectionSearch': { 'zh-CN': '选中网页文字弹出搜索工具条（默认开启，修改后刷新页面生效）' },
    'item.d.selSearchShowTranslate': { 'zh-CN': '工具条末尾显示「译」按钮，点按划词翻译' },
    'item.d.selSearchTransAuto': { 'zh-CN': '划词后立即自动翻译（默认关闭，避免打扰）' },
    'item.d.selSearchAlwaysShowOpenLink': { 'zh-CN': '无论选中内容是否像地址，都显示「打开网站」按钮（默认关闭）' },
    'item.d.siteScopeMode': { 'zh-CN': '决定脚本在哪些站点运行。全部站点 = 不限；仅名单内生效 = 只在下方名单内的站点运行，其余站点注入后秒退（近零开销）；名单内不生效 = 名单内站点整站暂停（不注入任何净化/美化/划词/验证码）。改动需刷新页面生效。' },
    'item.d.darkMode': { 'zh-CN': '跟随系统自动切换暗黑模式' },
    'item.d.cleanCopy': { 'zh-CN': '复制链接时自动去除追踪参数' },
    'item.d.adStats': { 'zh-CN': '统计并显示本次/累计/当前站点拦截数量，并在「关于」页顶部生成数据看板（来源占比扇形图 + 近 7/30/90 天趋势折线图，按天数据保留 90 天）。关闭后不再扫描 DOM 统计，面板显示「统计已关闭」，历史数据仍保留' },
    'item.d.adBadge': { 'zh-CN': '在页面右下角常驻一个小盾牌，显示本次已拦截的广告数量，点击可查看明细（本次/累计/当前站点）。默认关闭，避免遮挡页面内容。' },
    'item.d.shortcutPanel': { 'zh-CN': 'Ctrl+Shift+A 一键打开设置面板' },
    'item.d.shortcutPause': { 'zh-CN': 'Ctrl+Shift+P 全局暂停或恢复广告净化' },
    'item.d.shortcutYtp': { 'zh-CN': 'Alt+Shift+R/F/H/V 旋转/填充/翻转视频' },
    'ph.坚果云邮箱_用户名': { 'zh-CN': '坚果云邮箱 / 用户名' },
    'ph.坚果云_应用密码_': { 'zh-CN': '坚果云「应用密码」' },
    'ph.输入网址关键词': { 'zh-CN': '输入网址关键词' },
    'ph.输入关键词_至少2个字_': { 'zh-CN': '输入关键词（至少2个字）' },
    'ph.如_example_com': { 'zh-CN': '如 example.com' },
    'ph.输入网址片段': { 'zh-CN': '输入网址片段' },
    'ph.输入域名': { 'zh-CN': '输入域名' },
    'ph.如_baidu_com': { 'zh-CN': '如 baidu.com' },
    'ph.如_icbc_com_cn': { 'zh-CN': '如 icbc.com.cn' },

    'ls.title.siteScope': { 'zh-CN': '① 站点级 · 生效范围' },
    'ls.desc.siteScope': { 'zh-CN': '决定脚本在哪些站点运行：上方选模式，下方填名单。名单匹配规则为「当前域名包含该条目」（填 baidu.com 即覆盖其全部子域），填主域名即可。也可点油猴菜单「🚫 只暂停当前网站」一键增减本站，无需手输域名。' },
    'ls.ph.siteScope': { 'zh-CN': '如 icbc.com.cn（填主域名即可）' },
    'ls.title.captchaWhitelist': { 'zh-CN': '② 验证码级 · 自动扫描站点' },
    'ls.desc.captchaWhitelist': { 'zh-CN': '只在「验证码识别」模块内生效：触发方式选「白名单站点」时，仅这些站点会自动扫描识别。填完整 URL 或 *.example.com 亦可（脚本会自动提取域名主体）。不影响广告净化等其他功能。' },
    'ls.ph.captchaWhitelist': { 'zh-CN': '如 example.com' },
    'ls.title.captchaBlacklist': { 'zh-CN': '② 验证码级 · 跳过识别站点' },
    'ls.desc.captchaBlacklist': { 'zh-CN': '只在「验证码识别」模块内生效：URL 含其中字符串的页面会跳过验证码识别，避免在与验证码无关的页面反复出错打扰。不影响广告净化等其他功能。' },
    'ls.ph.captchaBlacklist': { 'zh-CN': '输入网址片段' },
    'ls.title.pingbiurl': { 'zh-CN': '③ 内容级 · 内容屏蔽（网址 / 关键词）' },
    'ls.desc.pingbiurl': { 'zh-CN': '只在搜索结果里生效：命中即移除该结果条目（百度 / Google / Bing / 360 / Yandex 等），不影响整站运行。上方开关总控下方两份名单。建议填有区分度的条目；过短的条目（如 com、通用词）会误伤大量结果。' },
    'ls.sub.pingbiurl': { 'zh-CN': '屏蔽这些网址' },
    'ls.ph.pingbiurl': { 'zh-CN': '输入网址关键词' },
    'ls.sub.pingbikw': { 'zh-CN': '屏蔽这些关键词' },
    'ls.ph.pingbikw': { 'zh-CN': '输入关键词（至少2个字）' },
    'title.关闭': { 'zh-CN': '关闭' },
    'title.NetClean：本站已暂停，点击管理': { 'zh-CN': 'NetClean：本站已暂停，点击管理' },
    'title.关闭提示': { 'zh-CN': '关闭提示' },
    'title.盐选内容（可在控制面板关闭此效果）': { 'zh-CN': '盐选内容（可在控制面板关闭此效果）' },
    'title.拖动调整位置｜左键打开菜单｜右键隐藏（刷新恢复）': { 'zh-CN': '拖动调整位置｜左键打开菜单｜右键隐藏（刷新恢复）' },
    'title.翻译': { 'zh-CN': '翻译' },
    'sec.百度广告过滤': { 'zh-CN': '百度广告过滤' },
    'sec.关键词过滤': { 'zh-CN': '关键词过滤' },
    'sec.链接优化': { 'zh-CN': '链接优化' },
    'sec.网站图标': { 'zh-CN': '网站图标' },
    'sec.卡片式美化': { 'zh-CN': '卡片式美化' },
    'sec.隐藏热搜/AI栏': { 'zh-CN': '隐藏热搜/AI栏' },
    'sec.护眼模式': { 'zh-CN': '护眼模式' },
    'sec.快捷入口': { 'zh-CN': '快捷入口' },
    'sec.Google 广告过滤': { 'zh-CN': 'Google 广告过滤' },
    'sec.Google 关键词过滤': { 'zh-CN': 'Google 关键词过滤' },
    'sec.隐藏 AI 概述': { 'zh-CN': '隐藏 AI 概述' },
    'sec.Google 美化': { 'zh-CN': 'Google 美化' },
    'sec.360 广告过滤': { 'zh-CN': '360 广告过滤' },
    'sec.360 关键词过滤': { 'zh-CN': '360 关键词过滤' },
    'sec.360 卡片美化': { 'zh-CN': '360 卡片美化' },
    'sec.Yandex 广告过滤': { 'zh-CN': 'Yandex 广告过滤' },
    'sec.Yandex 卡片美化': { 'zh-CN': 'Yandex 卡片美化' },
    'sec.Bing 广告过滤': { 'zh-CN': 'Bing 广告过滤' },
    'sec.隐藏 Bing Copilot': { 'zh-CN': '隐藏 Bing Copilot' },
    'sec.Bing 关键词过滤': { 'zh-CN': 'Bing 关键词过滤' },
    'sec.Bing 美化': { 'zh-CN': 'Bing 美化' },
    'sec.知乎广告 + 登录弹窗': { 'zh-CN': '知乎广告 + 登录弹窗' },
    'sec.知乎关键词过滤': { 'zh-CN': '知乎关键词过滤' },
    'sec.B站广告过滤': { 'zh-CN': 'B站广告过滤' },
    'sec.B站关键词过滤': { 'zh-CN': 'B站关键词过滤' },
    'sec.绕过登录限制': { 'zh-CN': '绕过登录限制' },
    'sec.画质解锁': { 'zh-CN': '画质解锁' },
    'sec.豆瓣广告 + 登录墙': { 'zh-CN': '豆瓣广告 + 登录墙' },
    'sec.豆瓣关键词过滤': { 'zh-CN': '豆瓣关键词过滤' },
    'sec.微博广告过滤': { 'zh-CN': '微博广告过滤' },
    'sec.微博关键词过滤': { 'zh-CN': '微博关键词过滤' },
    'sec.微博视频下载': { 'zh-CN': '微博视频下载' },
    'sec.YouTube 视频旋转/翻转': { 'zh-CN': 'YouTube 视频旋转/翻转' },
    'sec.YouTube 广告过滤': { 'zh-CN': 'YouTube 广告过滤' },
    'sec.YouTube 关键词过滤': { 'zh-CN': 'YouTube 关键词过滤' },
    'sec.YouTube 视频下载': { 'zh-CN': 'YouTube 视频下载' },
    'sec.Twitter 广告过滤': { 'zh-CN': 'Twitter 广告过滤' },
    'sec.Twitter 视频下载': { 'zh-CN': 'Twitter 视频下载' },
    'sec.CSDN 广告过滤': { 'zh-CN': 'CSDN 广告过滤' },
    'sec.CSDN 外链直达': { 'zh-CN': 'CSDN 外链直达' },
    'sec.CSDN 自动展开': { 'zh-CN': 'CSDN 自动展开' },
    'sec.CSDN 纯净阅读': { 'zh-CN': 'CSDN 纯净阅读' },
    'sec.小红书广告清理': { 'zh-CN': '小红书广告清理' },
    'sec.掘金广告清理': { 'zh-CN': '掘金广告清理' },
    'sec.思否广告清理': { 'zh-CN': '思否广告清理' },
    'sec.微信公号广告过滤': { 'zh-CN': '微信公号广告过滤' },
    'sec.微信公号关键词过滤': { 'zh-CN': '微信公号关键词过滤' },
    'sec.吾爱破解自动签到': { 'zh-CN': '吾爱破解自动签到' },
    'sec.暗黑模式': { 'zh-CN': '暗黑模式' },
    'sec.干净复制': { 'zh-CN': '干净复制' },
    'sec.被动去广告': { 'zh-CN': '被动去广告' },
    'sec.禁用第三方 iframe': { 'zh-CN': '禁用第三方 iframe' },
    'sec.护眼色': { 'zh-CN': '护眼色' },
    'sec.网址过滤列表': { 'zh-CN': '网址过滤列表' },
    'sec.关键词过滤列表': { 'zh-CN': '关键词过滤列表' },
    'sec.打开控制面板快捷键': { 'zh-CN': '打开控制面板快捷键' },
    'sec.暂停/恢复快捷键': { 'zh-CN': '暂停/恢复快捷键' },
    'sec.YouTube 旋转快捷键': { 'zh-CN': 'YouTube 旋转快捷键' },
    'sec.好看视频暂停广告屏蔽': { 'zh-CN': '好看视频暂停广告屏蔽' },
    'sec.仅白名单域名启用': { 'zh-CN': '仅白名单域名启用' },
    'sec.被动扫描全局化': { 'zh-CN': '被动扫描全局化' },
    'sec.启用域名（内部白名单）': { 'zh-CN': '启用域名（内部白名单）' },
    'sec.启用验证码识别': { 'zh-CN': '启用验证码识别' },
    'sec.验证码触发方式': { 'zh-CN': '验证码触发方式' },
    'sec.识别引擎': { 'zh-CN': '识别引擎' },
    'sec.极速接口地址': { 'zh-CN': '极速接口地址' },
    'sec.精准接口地址': { 'zh-CN': '精准接口地址' },
    'sec.自动查找验证码': { 'zh-CN': '自动查找验证码' },
    'sec.显示提示条': { 'zh-CN': '显示提示条' },
    'sec.滑动验证码': { 'zh-CN': '滑动验证码' },
    'sec.精准引擎识别码': { 'zh-CN': '精准引擎识别码' },
    'sec.云码 Token': { 'zh-CN': '云码 Token' },
    'sec.验证码自动启用站点': { 'zh-CN': '验证码自动启用站点' },
    'sec.验证码识别黑名单': { 'zh-CN': '验证码识别黑名单' },
    'sec.脚本启用站点黑名单': { 'zh-CN': '脚本启用站点黑名单' },
    'sec.黑名单站点': { 'zh-CN': '黑名单站点' },
    'sec.白名单域名': { 'zh-CN': '白名单域名' },
    'sec.广告拦截统计': { 'zh-CN': '广告拦截统计' },
    'sec.划词搜索总开关': { 'zh-CN': '划词搜索总开关' },
    'sec.显示翻译按钮': { 'zh-CN': '显示翻译按钮' },
    'sec.自动翻译': { 'zh-CN': '自动翻译' },
    'sec.打开链接按钮常驻': { 'zh-CN': '打开链接按钮常驻' },
    'sec.工具栏主题': { 'zh-CN': '工具栏主题' },
    'sec.工具栏透明度': { 'zh-CN': '工具栏透明度' },
    'sec.毛玻璃效果': { 'zh-CN': '毛玻璃效果' },
    'sec.翻译引擎': { 'zh-CN': '翻译引擎' },
    'sec.自动翻译（翻译设置）': { 'zh-CN': '自动翻译（翻译设置）' },
    'sec.目标语言': { 'zh-CN': '目标语言' },
    'sec.自动目标语言': { 'zh-CN': '自动目标语言' },
    'sec.CORS 代理前缀（兜底）': { 'zh-CN': 'CORS 代理前缀（兜底）' },
    'sec.① 通用防护（全站生效）': { 'zh-CN': '① 通用防护（全站生效）' },
    'sec.② 搜索引擎 · 广告过滤': { 'zh-CN': '② 搜索引擎 · 广告过滤' },
    'sec.③ 搜索引擎 · 美化与增强': { 'zh-CN': '③ 搜索引擎 · 美化与增强' },
    'sec.④ 视频平台 · 广告过滤': { 'zh-CN': '④ 视频平台 · 广告过滤' },
    'sec.⑤ 视频平台 · 增强与下载': { 'zh-CN': '⑤ 视频平台 · 增强与下载' },
    'sec.⑥ 社区内容 · 广告与登录墙': { 'zh-CN': '⑥ 社区内容 · 广告与登录墙' },
    'sec.⑦ 社区内容 · 增强': { 'zh-CN': '⑦ 社区内容 · 增强' },
    'sec.⑧ 内容屏蔽（关键词 / 网址 · 各站统一）': { 'zh-CN': '⑧ 内容屏蔽（关键词 / 网址 · 各站统一）' },
    'sec.① 基础开关': { 'zh-CN': '① 基础开关' },
    'sec.② 识别引擎与凭证': { 'zh-CN': '② 识别引擎与凭证' },
    'sec.③ 智能与防护': { 'zh-CN': '③ 智能与防护' },
    'sec.总开关': { 'zh-CN': '总开关' },
    'sec.性能模式': { 'zh-CN': '性能模式' },
    'sec.全局增强': { 'zh-CN': '全局增强' },
    'sec.统计与显示': { 'zh-CN': '统计与显示' },
    'sec.全局快捷键': { 'zh-CN': '全局快捷键' },
    'sec.YouTube 视频旋转': { 'zh-CN': 'YouTube 视频旋转' },
    'sec.从云端下载': { 'zh-CN': '从云端下载' },
    'sec.无法添加': { 'zh-CN': '无法添加' },
    'sec.删除搜索引擎': { 'zh-CN': '删除搜索引擎' },
    'sec.恢复默认引擎': { 'zh-CN': '恢复默认引擎' },
    'sec.删除条目': { 'zh-CN': '删除条目' },
    'sec.导入预设站点': { 'zh-CN': '导入预设站点' },
    'sec.清空黑名单': { 'zh-CN': '清空黑名单' },
    'sec.过短条目确认': { 'zh-CN': '过短条目确认' },
    'sec.致命条目确认': { 'zh-CN': '致命条目确认' },
    'sec.导入配置': { 'zh-CN': '导入配置' },
    'sec.恢复默认设置': { 'zh-CN': '恢复默认设置' },
    'sec.验证码类型': { 'zh-CN': '验证码类型' },
    'sec.验证码子类': { 'zh-CN': '验证码子类' },
    'sec.导入云备份': { 'zh-CN': '导入云备份' },
    'sec.导入成功': { 'zh-CN': '导入成功' },
    'sec.下载失败': { 'zh-CN': '下载失败' },
    'sec.删除云备份': { 'zh-CN': '删除云备份' },
    'sec.打开失败': { 'zh-CN': '打开失败' },

  };
    return _I18N;
  }

  let _s2tData = null;
  function getS2TData() {
    if (_s2tData) return _s2tData;
  const S2T_FROM = '㐷㐹㐽㑇㑈㑔㑩㓥㓰㔉㖊㖞㘎㚯㛀㛣㛤㟆㟥㡎㤘㤽㥪㧏㧐㧑㧟㧰㨫㭎㭏㭤㭴㱩㱮㲿㳔㳕㳠㳡㳽㴋㶉㶶㶽㺍㻅䀥䁖䂵䃅䅉䅟䇲䉤䌶䌷䌸䌹䌺䌻䌼䌽䌾䌿䍀䍁䍠䎬䏝䓓䓕䓖䓨䗖䙌䙓䜣䜤䜧䜩䝙䞍䞐䟢䥺䥽䥾䦂䦃䦅䦆䦶䦷䩄䯄䯅䲝䲟䲠䲡䲢䲣䴓䴔䴕䴖䴗䴘䴙䶮万与丑专业丛东丝丢两严丧个丰临为丽举么义乌乐乔习乡书买乱争于亏云亘亚产亩亲亵亸亿仅仆从仑仓仪们价众优伙会伛伞伟传伡伣伤伥伦伧伪伫体余佣佥侠侣侥侦侧侨侩侪侬侭俣俦俨俩俪俫俭债倾偬偻偾偿傤傥傧储傩僞儿兑兖党兰关兴兹养兽冁内冈册写军农冯冲决况冻净凄准凉减凑凛几凤凫凭凯凶击凿刍划刘则刚创删别刬刭刹刽刾刿剀剂剐剑剥剧劝办务劢动励劲劳势勋勚匀匦匮区医华协单卖占卢卤卧卫却卺厂厅历厉压厌厍厐厕厘厢厣厦厨厩厮县叁参叆叇双发变叙叠台叶号叹叽吁后吓吕吗吨听启吴呐呒呓呕呖呗员呙呛呜咏咙咛咝咤咨咸响哑哒哓哔哕哗哙哜哝哟唛唝唠唡唢唤啓啧啬啭啮啯啰啴啸喫喷喽喾嗫嗳嘘嘤嘱噜嚣团园囱围囵国图圆圣圹场坏块坚坛坜坝坞坟坠垄垅垆垒垦垩垫垭垯垱垲垴埘埙埚堑堕塆墙壮声壳壶壸处备复够头夸夹夺奁奂奋奖奥妆妇妈妩妪妫姗姹娄娅娆娇娈娱娲娴婳婴婵婶媪媭嫒嫔嫱嫺嬀嬷孙学孪宁宝实宠审宪宫宽宾寝对寻导寿将尔尘尝尧尴尸尽层屃屉届属屡屦屿岁岂岖岗岘岚岛岩岭岳岽岿峃峄峡峣峤峥峦峯崂崃崄崭嵘嵚嵝巅巩巯币帅师帏帐帘帜带帧帮帱帻帼幂干并幺广庄庆庐庑库应庙庞废庼廪开异弃弑张弥弪弯弹强归当录彟彦彨彻征径徕忆忏忧忾怀态怂怃怄怅怆怜总怼怿恋恒恳恶恸恹恺恻恼恽悦悫悬悭悮悯惊惧惨惩惫惬惭惮惯愠愤愦愿慑慭懑懒懔戆戋戏戗战戬戯户扑执扩扪扫扬扰抚抛抟抠抡抢护报担拟拢拣拥拦拧拨择挂挚挛挜挝挞挟挠挡挢挣挤挥挦捝捞损捡换捣据掳掴掷掸掺掼揽揾揿搀搁搂搄搅携摄摅摆摇摈摊撄撑撵撷撸撺擜擞攒敌敚敛敩数斋斓斗斩断无旧时旷旸昙昵昼昽显晋晒晓晔晕晖暂暧术朴机杀杂权杠条来杨杩杰极构枞枢枣枥枧枨枪枫枭柜柠柽栀栅标栈栉栊栋栌栎栏树栖样栾桠桡桢档桤桥桦桧桨桩桪梦梼梾梿检棁棂棱椁椝椟椠椢椤椫椭椮楼榄榅榇榈榉榝槚槛槟槠樑横樯樱橥橱橹橼檐檩欢欤欧歼殁殇残殒殓殚殡殴毁毂毕毙毡毵氇气氢氩氲汇汉污汤汹沄沟没沣沤沥沦沧沨沩沪泄泞泪泶泷泸泺泻泼泽泾洁洒洼浃浅浆浇浈浉浊测浍济浏浐浑浒浓浔浕涂涌涚涛涝涞涟涠涡涢涣涤润涧涨涩淀渊渌渍渎渐渑渔渖渗温游湾湿溁溃溅溆溇滗滚滞滟滠满滢滤滥滦滨滩滪潆潇潋潍潙潜潨潴澛澜濑濒灏灭灯灵灾灿炀炉炖炜炝点炼炽烁烂烃烛烟烦烧烨烩烫烬热焕焖焘煴熏爱爲爷牀牍牦牵牺犊状犷犸犹狈狝狞独狭狮狯狰狱狲猃猎猕猡猪猫猬献獭玑玙玚玛玮环现玱玺珐珑珰珲琎琏琐琼瑶瑷瑸璎瓒瓮瓯电画畅畴疖疗疟疠疡疬疭疮疯疱疴痈痉痒痖痨痪痫痹瘅瘆瘗瘘瘪瘫瘾瘿癞癡癣癫皁皑皱皲盏盐监盖盗盘眍眦眬着睁睐睑睾瞆瞒瞩矫矶矾矿砀码砖砗砚砜砺砻砾础硁硕硖硗硙硚确硵碍碛碜碱礼祃祎祕祢祯祷祸禀禄禅离秃秆种积称秽秾稆税稣稳穑穞穷窃窍窎窑窜窝窥窦窭竈竖竞笃笋笔笕笺笼笾筑筚筛筜筝筹筼签筿简箓箦箧箨箩箪箫篑篓篮篯篱簖籁籴类籼粜粝粤粪粮糁糇糉糍紧絷緼縆繮纔纟纠纡红纣纤纥约级纨纩纪纫纬纭纮纯纰纱纲纳纴纵纶纷纸纹纺纻纼纽纾线绀绁绂练组绅细织终绉绊绋绌绍绎经绐绑绒结绔绕绖绗绘给绚绛络绝绞统绠绡绢绣绤绥绦继绨绩绪绫绬续绮绯绰绱绲绳维绵绶绷绸绹绺绻综绽绾绿缀缁缂缃缄缅缆缇缈缉缊缋缌缍缎缏缐缑缒缓缔缕编缗缘缙缚缛缜缝缞缟缠缡缢缣缤缥缦缧缨缩缪缫缬缭缮缯缰缱缲缳缴缵罂网罗罚罢罴羁羟羡羣翘翙翚耢耧耸耻聂聋职聍联聩聪肃肠肤肮肴肾肿胀胁胆胜胧胨胪胫胶脉脍脏脐脑脓脔脚脣脱脶脸腊腌腘腭腻腼腽腾膑膻臜舆舣舰舱舻艰艳艺节芈芗芜芦苁苇苈苋苌苍苎苏苧苹范茎茏茑茔茕茧荆荐荙荚荛荜荝荞荟荠荡荣荤荥荦荧荨荩荪荫荬荭荮药莅莱莲莳莴莶获莸莹莺莼萚萝萤营萦萧萨葱蒀蒇蒉蒋蒌蒏蓝蓟蓠蓣蓥蓦蔂蔘蔷蔹蔺蔼蔿蕰蕲蕴薮藓藴蘖虏虑虚虫虬虮虱虽虾虿蚀蚁蚂蚃蚕蚝蚬蛊蛎蛏蛮蛰蛱蛲蛳蛴蜕蜗蜡蝇蝈蝉蝎蝼蝾螀螨蟏衅衆衔补衬衮袄袅袆袜袭袯装裆裈裏裢裣裤裥褛褴襕覈见观觃规觅视觇览觉觊觋觌觍觎觏觐觑觞触觯訚詟誉誊讠计订讣认讥讦讧讨让讪讫讬训议讯记讱讲讳讴讵讶讷许讹论讻讼讽设访诀证诂诃评诅识诇诈诉诊诋诌词诎诏诐译诒诓诔试诖诗诘诙诚诛诜话诞诟诠诡询诣诤该详诧诨诩诪诫诬语诮误诰诱诲诳说诵诶请诸诹诺读诼诽课诿谀谁谂调谄谅谆谇谈谉谊谋谌谍谎谏谐谑谒谓谔谕谖谗谘谙谚谛谜谝谞谟谠谡谢谣谤谥谦谧谨谩谪谫谬谭谮谯谰谱谲谳谴谵谶豮贝贞负贠贡财责贤败账货质贩贪贫贬购贮贯贰贱贲贳贴贵贶贷贸费贺贻贼贽贾贿赀赁赂赃资赅赆赇赈赉赊赋赌赍赎赏赐赑赒赓赔赕赖赗赘赙赚赛赜赝赞赟赠赡赢赣赪赵赶趋趱趸跃跄跖跞践跶跷跸跹跻踊踌踪踬踯蹑蹒蹰蹿躏躜躯輼车轧轨轩轪轫转轭轮软轰轱轲轳轴轵轶轷轸轹轺轻轼载轾轿辀辁辂较辄辅辆辇辈辉辊辋辌辍辎辏辐辑辒输辔辕辖辗辘辙辚辞辟辩辫边辽达迁过迈运还这进远违连迟迩迳迹适选逊递逦逻遗遥邓邝邬邮邹邺邻郁郏郐郑郓郦郧郸酂酝酦酱酽酾酿醖采释里鉢鉴銮錾鍼钅钆钇针钉钊钋钌钍钎钏钐钑钒钓钔钕钖钗钘钙钚钛钜钝钞钟钠钡钢钣钤钥钦钧钨钩钪钫钬钭钮钯钰钱钲钳钴钵钶钷钸钹钺钻钼钽钾钿铀铁铂铃铄铅铆铇铈铉铊铋铌铍铎铏铐铑铒铓铔铕铖铗铘铙铚铛铜铝铞铟铠铡铢铣铤铥铦铧铨铩铪铫铬铭铮铯铰铱铲铳铴铵银铷铸铹铺铻铼铽链铿销锁锂锃锄锅锆锇锈锉锊锋锌锍锎锏锐锑锒锓锔锕锖锗锘错锚锛锜锝锞锟锠锡锢锣锤锥锦锧锨锩锪锫锬锭键锯锰锱锲锳锴锵锶锷锸锹锺锻锼锽锾锿镀镁镂镃镄镅镆镇镈镉镊镋镌镍镎镏镐镑镒镓镔镕镖镗镘镙镚镛镜镝镞镟镠镡镢镣镤镥镦镧镨镩镪镫镬镭镮镯镰镱镲镳镴镵镶长门闩闪闫闬闭问闯闰闱闲闳间闵闶闷闸闹闺闻闼闽闾闿阀阁阂阃阄阅阆阇阈阉阊阋阌阍阎阏阐阑阒阓阔阕阖阗阘阙阚阛队阳阴阵阶际陆陇陈陉陕陦陧陨险随隐隶隽难雇雏雠雳雾霁霉霡霭靓靔静靥鞑鞒鞯鞲韦韧韨韩韪韫韬韵页顶顷顸项顺须顼顽顾顿颀颁颂颃预颅领颇颈颉颊颋颌颍颎颏颐频颒颓颔颕颖颗题颙颚颛颜额颞颟颠颡颢颣颤颥颦颧风飏飐飑飒飓飔飕飖飗飘飙飚飞飨餍饣饤饥饦饧饨饩饪饫饬饭饮饯饰饱饲饳饴饵饶饷饸饹饺饻饼饽饾饿馀馁馂馃馄馅馆馇馈馉馊馋馌馍馎馏馐馑馒馓馔馕马驭驮驯驰驱驲驳驴驵驶驷驸驹驺驻驼驽驾驿骀骁骂骃骄骅骆骇骈骉骊骋验骍骎骏骐骑骒骓骔骕骖骗骘骙骚骛骜骝骞骟骠骡骢骣骤骥骦骧髅髋髌鬓鬶魇魉鮎鱼鱽鱾鱿鲀鲁鲂鲃鲄鲅鲆鲇鲈鲉鲊鲋鲌鲍鲎鲏鲐鲑鲒鲓鲔鲕鲖鲗鲘鲙鲚鲛鲜鲝鲞鲟鲠鲡鲢鲣鲤鲥鲦鲧鲨鲩鲪鲫鲬鲭鲮鲯鲰鲱鲲鲳鲴鲵鲶鲷鲸鲹鲺鲻鲼鲽鲾鲿鳀鳁鳂鳃鳄鳅鳆鳇鳈鳉鳊鳋鳌鳍鳎鳏鳐鳑鳒鳓鳔鳕鳖鳗鳘鳙鳚鳛鳜鳝鳞鳟鳠鳡鳢鳣鳤鸟鸠鸡鸢鸣鸤鸥鸦鸧鸨鸩鸪鸫鸬鸭鸮鸯鸰鸱鸲鸳鸴鸵鸶鸷鸸鸹鸺鸻鸼鸽鸾鸿鹀鹁鹂鹃鹄鹅鹆鹇鹈鹉鹊鹋鹌鹍鹎鹏鹐鹑鹒鹓鹔鹕鹖鹗鹘鹙鹚鹛鹜鹝鹞鹟鹠鹡鹢鹣鹤鹥鹦鹧鹨鹩鹪鹫鹬鹭鹮鹯鹰鹱鹲鹳鹴鹾麦麪麸麹麺麽黄黉黡黩黪黾鼋鼌鼍鼹齐齑齶齿龀龁龂龃龄龅龆龇龈龉龊龋龌龙龚龛龟鿎鿏鿒鿔';
  const S2T_TO   = '傌㑶偑㑳倲㑯儸劏劃劚噚喎㘚㜄媰㜏孋㠏嵾幓㥮懤慺掆㩳撝擓擽㩜棡椲樢樫殰殨瀇濧灡澾濄瀰潚鸂燶煱獱璯䁻瞜碽磾稏穇筴籔䊷紬縳絅䋙䋚綐綵䋻䋹繿繸䍦䎱膞薵薳藭罃螮䙡襬訢鿁䜀讌貙䝼賰躎釾鏺䥱䥇鐯鐥钁䦛䦟靦騧䯀䱽鮣鰆鰌鰧䱷鳾鵁鴷鶄鶪鷉鸊龑萬與醜專業叢東絲丟兩嚴喪個豐臨為麗舉麼義烏樂喬習鄉書買亂爭於虧雲亙亞產畝親褻嚲億僅僕從侖倉儀們價眾優夥會傴傘偉傳俥俔傷倀倫傖偽佇體餘傭僉俠侶僥偵側僑儈儕儂儘俁儔儼倆儷倈儉債傾傯僂僨償儎儻儐儲儺偽兒兌兗黨蘭關興茲養獸囅內岡冊寫軍農馮衝決況凍淨悽準涼減湊凜幾鳳鳧憑凱兇擊鑿芻劃劉則剛創刪別剗剄剎劊㓨劌剴劑剮劍剝劇勸辦務勱動勵勁勞勢勳勩勻匭匱區醫華協單賣佔盧滷臥衛卻巹廠廳歷厲壓厭厙龎廁釐廂厴廈廚廄廝縣叄參靉靆雙發變敘疊臺葉號嘆嘰籲後嚇呂嗎噸聽啟吳吶嘸囈嘔嚦唄員咼嗆嗚詠嚨嚀噝吒諮鹹響啞噠嘵嗶噦譁噲嚌噥喲嘜嗊嘮啢嗩喚啟嘖嗇囀齧嘓囉嘽嘯吃噴嘍嚳囁噯噓嚶囑嚕囂團園囪圍圇國圖圓聖壙場壞塊堅壇壢壩塢墳墜壟壠壚壘墾堊墊埡墶壋塏堖塒壎堝塹墮壪牆壯聲殼壺壼處備復夠頭誇夾奪奩奐奮獎奧妝婦媽嫵嫗媯姍奼婁婭嬈嬌孌娛媧嫻嫿嬰嬋嬸媼嬃嬡嬪嬙嫻媯嬤孫學孿寧寶實寵審憲宮寬賓寢對尋導壽將爾塵嘗堯尷屍盡層屓屜屆屬屢屨嶼歲豈嶇崗峴嵐島巖嶺嶽崬巋嶨嶧峽嶢嶠崢巒峰嶗崍嶮嶄嶸嶔嶁巔鞏巰幣帥師幃帳簾幟帶幀幫幬幘幗冪幹並么廣莊慶廬廡庫應廟龐廢廎廩開異棄弒張彌弳彎彈強歸當錄彠彥彲徹徵徑徠憶懺憂愾懷態慫憮慪悵愴憐總懟懌戀恆懇惡慟懨愷惻惱惲悅愨懸慳悞憫驚懼慘懲憊愜慚憚慣慍憤憒願懾憖懣懶懍戇戔戲戧戰戩戱戶撲執擴捫掃揚擾撫拋摶摳掄搶護報擔擬攏揀擁攔擰撥擇掛摯攣掗撾撻挾撓擋撟掙擠揮撏挩撈損撿換搗據擄摑擲撣摻摜攬搵撳攙擱摟揯攪攜攝攄擺搖擯攤攖撐攆擷擼攛㩵擻攢敵敓斂斆數齋斕鬥斬斷無舊時曠暘曇暱晝曨顯晉曬曉曄暈暉暫曖術樸機殺雜權槓條來楊榪傑極構樅樞棗櫪梘棖槍楓梟櫃檸檉梔柵標棧櫛櫳棟櫨櫟欄樹棲樣欒椏橈楨檔榿橋樺檜槳樁樳夢檮棶槤檢梲欞稜槨槼櫝槧槶欏樿橢槮樓欖榲櫬櫚櫸樧檟檻檳櫧梁橫檣櫻櫫櫥櫓櫞簷檁歡歟歐殲歿殤殘殞殮殫殯毆毀轂畢斃氈毿氌氣氫氬氳匯漢汙湯洶澐溝沒灃漚瀝淪滄渢溈滬洩濘淚澩瀧瀘濼瀉潑澤涇潔灑窪浹淺漿澆湞溮濁測澮濟瀏滻渾滸濃潯濜塗湧涗濤澇淶漣潿渦溳渙滌潤澗漲澀澱淵淥漬瀆漸澠漁瀋滲溫遊灣溼濚潰濺漵漊潷滾滯灩灄滿瀅濾濫灤濱灘澦瀠瀟瀲濰溈潛潀瀦瀂瀾瀨瀕灝滅燈靈災燦煬爐燉煒熗點煉熾爍爛烴燭煙煩燒燁燴燙燼熱煥燜燾熅燻愛為爺床牘犛牽犧犢狀獷獁猶狽獮獰獨狹獅獪猙獄猻獫獵獼玀豬貓蝟獻獺璣璵瑒瑪瑋環現瑲璽琺瓏璫琿璡璉瑣瓊瑤璦璸瓔瓚甕甌電畫暢疇癤療瘧癘瘍癧瘲瘡瘋皰痾癰痙癢瘂癆瘓癇痺癉瘮瘞瘻癟癱癮癭癩痴癬癲皂皚皺皸盞鹽監蓋盜盤瞘眥矓著睜睞瞼睪瞶瞞矚矯磯礬礦碭碼磚硨硯碸礪礱礫礎硜碩硤磽磑礄確磠礙磧磣鹼禮禡禕秘禰禎禱禍稟祿禪離禿稈種積稱穢穠穭稅穌穩穡穭窮竊竅窵窯竄窩窺竇窶灶豎競篤筍筆筧箋籠籩築篳篩簹箏籌篔籤篠簡籙簀篋籜籮簞簫簣簍籃籛籬籪籟糴類秈糶糲粵糞糧糝餱粽餈緊縶縕緪韁才糹糾紆紅紂纖紇約級紈纊紀紉緯紜紘純紕紗綱納紝縱綸紛紙紋紡紵紖紐紓線紺紲紱練組紳細織終縐絆紼絀紹繹經紿綁絨結絝繞絰絎繪給絢絳絡絕絞統綆綃絹繡綌綏絛繼綈績緒綾緓續綺緋綽鞝緄繩維綿綬繃綢綯綹綣綜綻綰綠綴緇緙緗緘緬纜緹緲緝縕繢緦綞緞緶線緱縋緩締縷編緡緣縉縛縟縝縫縗縞纏縭縊縑繽縹縵縲纓縮繆繅纈繚繕繒韁繾繰繯繳纘罌網羅罰罷羆羈羥羨群翹翽翬耮耬聳恥聶聾職聹聯聵聰肅腸膚骯餚腎腫脹脅膽勝朧腖臚脛膠脈膾髒臍腦膿臠腳唇脫腡臉臘醃膕顎膩靦膃騰臏羶臢輿艤艦艙艫艱豔藝節羋薌蕪蘆蓯葦藶莧萇蒼苧蘇薴蘋範莖蘢蔦塋煢繭荊薦薘莢蕘蓽萴蕎薈薺蕩榮葷滎犖熒蕁藎蓀蔭蕒葒葤藥蒞萊蓮蒔萵薟獲蕕瑩鶯蓴蘀蘿螢營縈蕭薩蔥蒕蕆蕢蔣蔞醟藍薊蘺蕷鎣驀虆參薔蘞藺藹蒍薀蘄蘊藪蘚蘊櫱虜慮虛蟲虯蟣蝨雖蝦蠆蝕蟻螞蠁蠶蠔蜆蠱蠣蟶蠻蟄蛺蟯螄蠐蛻蝸蠟蠅蟈蟬蠍螻蠑螿蟎蠨釁眾銜補襯袞襖嫋褘襪襲襏裝襠褌裡褳襝褲襉褸襤襴核見觀覎規覓視覘覽覺覬覡覿覥覦覯覲覷觴觸觶誾讋譽謄訁計訂訃認譏訐訌討讓訕訖託訓議訊記訒講諱謳詎訝訥許訛論訩訟諷設訪訣證詁訶評詛識詗詐訴診詆謅詞詘詔詖譯詒誆誄試詿詩詰詼誠誅詵話誕詬詮詭詢詣諍該詳詫諢詡譸誡誣語誚誤誥誘誨誑說誦誒請諸諏諾讀諑誹課諉諛誰諗調諂諒諄誶談讅誼謀諶諜謊諫諧謔謁謂諤諭諼讒諮諳諺諦謎諞諝謨讜謖謝謠謗諡謙謐謹謾謫譾謬譚譖譙讕譜譎讞譴譫讖豶貝貞負貟貢財責賢敗賬貨質販貪貧貶購貯貫貳賤賁貰貼貴貺貸貿費賀貽賊贄賈賄貲賃賂贓資賅贐賕賑賚賒賦賭齎贖賞賜贔賙賡賠賧賴賵贅賻賺賽賾贗贊贇贈贍贏贛赬趙趕趨趲躉躍蹌蹠躒踐躂蹺蹕躚躋踴躊蹤躓躑躡蹣躕躥躪躦軀轀車軋軌軒軑軔轉軛輪軟轟軲軻轤軸軹軼軤軫轢軺輕軾載輊轎輈輇輅較輒輔輛輦輩輝輥輞輬輟輜輳輻輯轀輸轡轅轄輾轆轍轔辭闢辯辮邊遼達遷過邁運還這進遠違連遲邇逕跡適選遜遞邐邏遺遙鄧鄺鄔郵鄒鄴鄰鬱郟鄶鄭鄆酈鄖鄲酇醞醱醬釅釃釀醞採釋裡缽鑑鑾鏨針釒釓釔針釘釗釙釕釷釺釧釤鈒釩釣鍆釹鍚釵鈃鈣鈈鈦鉅鈍鈔鍾鈉鋇鋼鈑鈐鑰欽鈞鎢鉤鈧鈁鈥鈄鈕鈀鈺錢鉦鉗鈷缽鈳鉕鈽鈸鉞鑽鉬鉭鉀鈿鈾鐵鉑鈴鑠鉛鉚鉋鈰鉉鉈鉍鈮鈹鐸鉶銬銠鉺鋩錏銪鋮鋏鋣鐃銍鐺銅鋁銱銦鎧鍘銖銑鋌銩銛鏵銓鎩鉿銚鉻銘錚銫鉸銥鏟銃鐋銨銀銣鑄鐒鋪鋙錸鋱鏈鏗銷鎖鋰鋥鋤鍋鋯鋨鏽銼鋝鋒鋅鋶鐦鐧銳銻鋃鋟鋦錒錆鍺鍩錯錨錛錡鍀錁錕錩錫錮鑼錘錐錦鑕鍁錈鍃錇錟錠鍵鋸錳錙鍥鍈鍇鏘鍶鍔鍤鍬鍾鍛鎪鍠鍰鎄鍍鎂鏤鎡鐨鎇鏌鎮鎛鎘鑷钂鐫鎳鎿鎦鎬鎊鎰鎵鑌鎔鏢鏜鏝鏍鏰鏞鏡鏑鏃鏇鏐鐔钁鐐鏷鑥鐓鑭鐠鑹鏹鐙鑊鐳鐶鐲鐮鐿鑔鑣鑞鑱鑲長門閂閃閆閈閉問闖閏闈閒閎間閔閌悶閘鬧閨聞闥閩閭闓閥閣閡閫鬮閱閬闍閾閹閶鬩閿閽閻閼闡闌闃闠闊闋闔闐闒闕闞闤隊陽陰陣階際陸隴陳陘陝隯隉隕險隨隱隸雋難僱雛讎靂霧霽黴霢靄靚靝靜靨韃鞽韉韝韋韌韍韓韙韞韜韻頁頂頃頇項順須頊頑顧頓頎頒頌頏預顱領頗頸頡頰頲頜潁熲頦頤頻頮頹頷頴穎顆題顒顎顓顏額顳顢顛顙顥纇顫顬顰顴風颺颭颮颯颶颸颼颻飀飄飆飈飛饗饜飠飣飢飥餳飩餼飪飫飭飯飲餞飾飽飼飿飴餌饒餉餄餎餃餏餅餑餖餓餘餒餕餜餛餡館餷饋餶餿饞饁饃餺餾饈饉饅饊饌饢馬馭馱馴馳驅馹駁驢駔駛駟駙駒騶駐駝駑駕驛駘驍罵駰驕驊駱駭駢驫驪騁驗騂駸駿騏騎騍騅騌驌驂騙騭騤騷騖驁騮騫騸驃騾驄驏驟驥驦驤髏髖髕鬢鬹魘魎鯰魚魛魢魷魨魯魴䰾魺鮁鮃鯰鱸鮋鮓鮒鮊鮑鱟鮍鮐鮭鮚鮳鮪鮞鮦鰂鮜鱠鱭鮫鮮鮺鯗鱘鯁鱺鰱鰹鯉鰣鰷鯀鯊鯇鮶鯽鯒鯖鯪鯕鯫鯡鯤鯧鯝鯢鯰鯛鯨鰺鯴鯔鱝鰈鰏鱨鯷鰮鰃鰓鱷鰍鰒鰉鰁鱂鯿鰠鰲鰭鰨鰥鰩鰟鰜鰳鰾鱈鱉鰻鰵鱅䲁鰼鱖鱔鱗鱒鱯鱤鱧鱣䲘鳥鳩雞鳶鳴鳲鷗鴉鶬鴇鴆鴣鶇鸕鴨鴞鴦鴒鴟鴝鴛鷽鴕鷥鷙鴯鴰鵂鴴鵃鴿鸞鴻鵐鵓鸝鵑鵠鵝鵒鷳鵜鵡鵲鶓鵪鵾鵯鵬鵮鶉鶊鵷鷫鶘鶡鶚鶻鶖鷀鶥鶩鷊鷂鶲鶹鶺鷁鶼鶴鷖鸚鷓鷚鷯鷦鷲鷸鷺䴉鸇鷹鸌鸏鸛鸘鹺麥麵麩麴麵麼黃黌黶黷黲黽黿鼂鼉鼴齊齏顎齒齔齕齗齟齡齙齠齜齦齬齪齲齷龍龔龕龜䃮䥑鿓鎶';

  const S2T_WORDS = [['复制', '複製'], ['重复', '重複'], ['复选', '複選'], ['回复', '回覆'], ['复杂', '複雜'], ['干净', '乾淨'], ['签名', '簽名'], ['软件', '軟體'], ['硬件', '硬體'], ['鼠标', '滑鼠'], ['内存', '記憶體'], ['视频', '視頻']];
    _s2tData = { FROM: S2T_FROM, TO: S2T_TO, WORDS: S2T_WORDS };
    return _s2tData;
  }
  function s2t(s) {
    if (!s) return s;
    const d = getS2TData();
    let out = String(s);
    for (let i = 0; i < d.WORDS.length; i++) out = out.split(d.WORDS[i][0]).join(d.WORDS[i][1]);
    let r = '';
    for (let i = 0; i < out.length; i++) {
      const p = d.FROM.indexOf(out[i]);
      r += p >= 0 ? d.TO[p] : out[i];
    }
    return r;
  }

  let _t2sMap = null;
  function getT2SMap() {
    if (_t2sMap) return _t2sMap;
    const d = getS2TData();
    const m = {};
    for (let i = 0; i < d.FROM.length; i++) {
      const tw = d.TO[i];
      if (tw !== d.FROM[i] && !m[tw]) m[tw] = d.FROM[i];
    }
    _t2sMap = m;
    return m;
  }
  function t2s(s) {
    if (!s) return s;
    const d = getS2TData();
    const map = getT2SMap();
    let out = String(s);
    for (let i = 0; i < d.WORDS.length; i++) out = out.split(d.WORDS[i][1]).join(d.WORDS[i][0]);
    let r = '';
    for (let i = 0; i < out.length; i++) r += (map[out[i]] || out[i]);
    return r;
  }

  function twText(s) {
    const raw = String(s == null ? '' : s);
    try { return uiLang() === 'zh-TW' ? s2t(raw) : raw; } catch (e) { return raw; }
  }

  function uiLang() {
    try {
      const v = getScriptCfg().uiLang;
      return v === 'zh-TW' ? v : 'zh-CN';
    } catch (e) { return 'zh-CN'; }
  }

  function uiTheme() {
    try {
      const v = getScriptCfg().uiTheme;
      if (v === 'auto') { try { return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; } catch (e) { return 'light'; } }
      return v === 'dark' ? 'dark' : 'light';
    } catch (e) { return 'light'; }
  }

  function uiThemeMode() {
    try { const v = getScriptCfg().uiTheme; return (v === 'dark' || v === 'auto') ? v : 'light'; } catch (e) { return 'light'; }
  }

  function t(key, vars) {
    const e = getI18N()[key];
    if (!e) { dbg('[NetClean] i18n 未收录的 key：' + key); return key; }
    const cur = uiLang();
    let s = e[cur] != null ? e[cur] : e['zh-CN'];
    if (s == null) s = '';

    if (cur === 'zh-TW' && e['zh-TW'] == null) s = s2t(s);
    if (vars) s = s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
    return s;
  }

  function tp(key, fb) {
    const e = getI18N()[key];
    if (!e) return fb;
    const s = t(key);
    return (s == null || s === '') ? fb : s;
  }

  const NC_S2T_SKIP_SEL = '.zk-set-list-val,.zk-set-import-ta,.zk-fb-out,.zk-set-list-edit';
  function tTree(root) {
    if (uiLang() !== 'zh-TW' || !root) return;
    const SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, SVG: 1, INPUT: 1, TEXTAREA: 1 };
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    const nodes = []; let n;
    while ((n = w.nextNode())) nodes.push(n);
    for (const node of nodes) {
      const p = node.parentElement;
      if (!p || SKIP[p.tagName]) continue;
      if (p.closest && p.closest(NC_S2T_SKIP_SEL)) continue;
      const v = node.nodeValue;
      if (!v || !v.trim()) continue;
      const c = s2t(v);
      if (c !== v) node.nodeValue = c;
    }

    root.querySelectorAll('[placeholder],[title],[aria-label]').forEach(el => {
      ['placeholder', 'title', 'aria-label'].forEach(a => {
        const v = el.getAttribute(a);
        if (v && v.trim()) { const c = s2t(v); if (c !== v) el.setAttribute(a, c); }
      });
    });
  }

  const NC_NO_RESP = '（服务器无响应：常见于油猴跨域授权被拒——若为自定义域名请在油猴弹窗/设置中允许；或网络不通、地址有误）';

  const NC_DL_FAIL = '下载失败 HTTP ';

  function xorDecrypt(cipher, key) {
    if (!cipher || !key) return cipher;
    if (!String(cipher).startsWith('enc:')) return cipher;
    const payload = String(cipher).slice(4);
    const k = unescape(encodeURIComponent(String(key)));
    const text = atob(payload);
    let out = '';
    for (let i = 0; i < text.length; i++) {
      out += String.fromCharCode(text.charCodeAt(i) ^ k.charCodeAt(i % k.length));
    }
    try { return decodeURIComponent(escape(out)); } catch(e) { return out; }
  }

  function ncB64FromBytes(bytes) { let s = ''; for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]); return btoa(s); }
  function ncB64ToBytes(str) { const s = atob(str); const out = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i); return out; }
  function ncCryptoSubtle() { try { const c = (typeof crypto !== 'undefined') ? crypto : null; return (c && c.subtle) || null; } catch (e) { return null; } }
  async function ncEncryptConfig(text, key) {
    const subtle = ncCryptoSubtle();
    if (!subtle) throw new Error('当前页面不支持 WebCrypto（需 HTTPS 安全上下文），已取消上传以免明文同步');
    const enc = new TextEncoder();
    const salt = new Uint8Array(16), iv = new Uint8Array(12);
    crypto.getRandomValues(salt); crypto.getRandomValues(iv);
    const baseKey = await subtle.importKey('raw', enc.encode(String(key)), 'PBKDF2', false, ['deriveKey']);
    const aesKey = await subtle.deriveKey({ name: 'PBKDF2', salt: salt, iterations: 100000, hash: 'SHA-256' }, baseKey, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    const ct = await subtle.encrypt({ name: 'AES-GCM', iv: iv }, aesKey, enc.encode(String(text)));
    const packed = new Uint8Array(16 + 12 + ct.byteLength);
    packed.set(salt, 0); packed.set(iv, 16); packed.set(new Uint8Array(ct), 28);
    return 'enc2:' + ncB64FromBytes(packed);
  }
  async function ncDecryptConfig(cipher, key) {
    const s = String(cipher || '');
    if (s.slice(0, 5) === 'enc2:') {
      const subtle = ncCryptoSubtle();
      if (!subtle) throw new Error('当前页面不支持 WebCrypto（需 HTTPS 安全上下文），无法解密');
      const packed = ncB64ToBytes(s.slice(5));
      if (packed.length < 29) throw new Error('加密数据损坏（长度不足）');
      const salt = packed.slice(0, 16), iv = packed.slice(16, 28), ct = packed.slice(28);
      const enc = new TextEncoder();
      const baseKey = await subtle.importKey('raw', enc.encode(String(key)), 'PBKDF2', false, ['deriveKey']);
      const aesKey = await subtle.deriveKey({ name: 'PBKDF2', salt: salt, iterations: 100000, hash: 'SHA-256' }, baseKey, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
      let pt;
      try { pt = await subtle.decrypt({ name: 'AES-GCM', iv: iv }, aesKey, ct); }
      catch (e) { throw new Error('解密失败：密码不对或数据被改动'); }
      return new TextDecoder().decode(pt);
    }
    return xorDecrypt(s, key);
  }
  function webdavAuthHeader(user, pass) {
    try { return 'Basic ' + btoa(unescape(encodeURIComponent(user + ':' + pass))); } catch(e) { return 'Basic ' + btoa(user + ':' + pass); }
  }

  function webdavBaseUrl(server, path) {
    let s = (server || '').trim().replace(/[\\]+/g, '/');
    if (!s) return '';
    if (!/^https?:\/\//i.test(s)) s = 'https://' + s;
    if (s.endsWith('/')) s = s.slice(0, -1);
    let p = (path || '').trim().replace(/[\\]+/g, '/');
    if (p.startsWith('/')) p = p.slice(1);

    const seg = p.split('/').map(function(x){
      let d = x; try { d = decodeURIComponent(x); } catch(e) {}
      try { return encodeURIComponent(d); } catch(e) { return x; }
    });
    return s + '/' + seg.join('/');
  }

  function webdavErrText(r) {
    let t = (r && (r.responseText || r.response)) || '';
    const m = t.match(/<s:message>([\s\S]*?)<\/s:message>/i) || t.match(/<message>([\s\S]*?)<\/message>/i);
    if (m) t = m[1].trim();
    if (t.length > 160) t = t.slice(0, 160) + '…';
    return t;
  }

  let _ncWebdavEtag = { path: '', tag: '' };
  function ncWebdavStrongEtag(h) {
    if (!h) return '';
    var v = String(h).trim();
    if (v.indexOf('W/') === 0) return '';
    if (!/^"[^"]+"$/.test(v)) return '';
    if (/-(gzip|br|deflate)"$/.test(v)) return '';
    return v;
  }
  function ncRespHeader(r, name) {
    try {
      var hs = (r && r.responseHeaders) || '';
      if (!hs) return '';
      var m = hs.match(new RegExp('^' + name + ':\\s*(.+)$', 'im'));
      return m ? m[1].trim() : '';
    } catch (e) { return ''; }
  }
  function webdavRequest(opts) {
    return new Promise((resolve, reject) => {
      const cs = getConfig().cloudSync || {};
      if (!cs.server || !cs.username) { reject(new Error('请先填写 WebDAV 服务器与用户名')); return; }
      try { ncNetLog(webdavBaseUrl(cs.server, opts.path || cs.path), 'cloud'); } catch (e) {}
      GM_xmlhttpRequest({
        method: opts.method || 'GET',
        url: webdavBaseUrl(cs.server, opts.path || cs.path),
        headers: Object.assign({
          'Authorization': webdavAuthHeader(cs.username, cs.password || ''),
          'Content-Type': opts.contentType || 'application/octet-stream'
        }, opts.headers || {}),
        data: opts.data,
        responseType: opts.responseType || 'text',
        timeout: opts.timeout || 15000,
        onload: r => resolve(r),

        onerror: r => reject(Object.assign(new Error('网络请求失败'
          + (r && r.status ? ' HTTP ' + r.status : NC_NO_RESP)),
          { resp: r })),
        ontimeout: () => reject(new Error('请求超时'))
      });
    });
  }

  const _ensuredDirs = new Set();
  async function webdavEnsureDirs(path) {
    const dirs = (path || '').replace(/^\//, '').split('/');
    dirs.pop();
    let acc = '';
    for (let i = 0; i < dirs.length; i++) {
      acc += '/' + dirs[i];
      if (_ensuredDirs.has(acc)) continue;
      try {
        const r = await webdavRequest({ method: 'MKCOL', path: acc });

        if (r.status === 201 || r.status === 405 || r.status === 409) _ensuredDirs.add(acc);

      } catch(e) {  }
    }
  }

  const _CLOUD_FAIL_NOTIFY_INTERVAL = 5 * 60 * 1000;
  let _cloudAutoFailCount = 0;
  let _cloudLastFailNotifyAt = 0;
  let _cloudLastFailHandledAt = 0;

  function _handleCloudSyncFailure(stage, msg, manual) {
    const text = String(msg == null ? '' : msg).slice(0, 80);
    if (!manual) {

      const now = Date.now();
      if (now - _cloudLastFailHandledAt > 1200) {
        _cloudLastFailHandledAt = now;
        _cloudAutoFailCount++;
        try {
          const cfg = getConfig();
          if (!cfg.cloudSync) cfg.cloudSync = {};
          cfg.cloudSync.lastSyncError = text;
          cfg.cloudSync.lastSyncOk = false;
          writeConfig(cfg, true);
        } catch (e) { dbg('[NetClean] 云同步失败状态落盘失败（下一轮仍会重试）', e); }
      }
    }
    try {
      const tag = manual ? '' : '（自动同步）';
      const tries = _cloudAutoFailCount > 1 ? '，已连续失败 ' + _cloudAutoFailCount + ' 次' : '';
      console.warn('[NetClean] 云同步' + (stage === 'down' ? '下载' : '上传') + '失败' + tag + '：' + text);

      const now2 = Date.now();
      if (manual || now2 - _cloudLastFailNotifyAt > _CLOUD_FAIL_NOTIFY_INTERVAL) {
        _cloudLastFailNotifyAt = now2;
        if (typeof zkToast === 'function') zkToast('云同步失败：' + text + tries, { type: 'warn', dur: 5000 });
      }
    } catch (e) { dbg('[NetClean] 云同步失败提示发送失败', e); }
  }

  function _clearCloudSyncFailure() {
    _cloudAutoFailCount = 0;
    try {
      const cfg = getConfig();
      if (cfg.cloudSync && (cfg.cloudSync.lastSyncError || cfg.cloudSync.lastSyncOk === false)) {
        cfg.cloudSync.lastSyncError = '';
        cfg.cloudSync.lastSyncOk = true;
        writeConfig(cfg, true);
      }
    } catch (e) { dbg('[NetClean] 云同步成功状态落盘失败', e); }
  }

  function _cloudSyncDownFail(force, msg) {
    _handleCloudSyncFailure('down', msg, force === true);
    return { ok: false, msg: msg };
  }
  async function cloudSyncUp(force) {
    const cfg = getConfig();
    const cs = cfg.cloudSync || {};
    if (!force && !cs.enabled) return { ok: false, msg: '自动同步未开启' };
    const p = getCloudProvider(cs.type);
    if (cs.type === 'webdav') {
      if (!cs.server || !cs.username) return { ok: false, msg: '服务器/用户名未填写' };
    } else if (cs.type === 'gist') {
      if (!cs.gistToken) return { ok: false, msg: 'GitHub 访问令牌未填写' };
    } else {
      if (!cs.oauthToken) return { ok: false, msg: '访问令牌未填写' };
    }
    try {
      const exportCfg = JSON.parse(JSON.stringify(cfg));
      if (exportCfg.cloudSync) exportCfg.cloudSync.password = '';
      let body = JSON.stringify(exportCfg, null, 2);
      if (cs.type === 'webdav' && cs.protect && cs.password) body = await ncEncryptConfig(body, cs.password);
      const mainName = (cs.path || NC_CFG_PATH).split('/').pop() || 'netclean-config-v6.json';
      const r = await p.create(cfg, body, mainName);
      if (r.ok) {
        const cfgNow = getConfig();
        if (!cfgNow.cloudSync) cfgNow.cloudSync = {};
      cfgNow.cloudSync.lastSync = Date.now();
      try { writeConfig(cfgNow, true); } catch(e) { dbg('[NetClean] 写回云同步时间戳失败（不影响同步本身）', e); }
        _clearCloudSyncFailure();
      } else {
        _handleCloudSyncFailure('up', r.msg, force === true);
      }
      return r.ok ? { ok: true, msg: '已上传到云端' } : r;
    } catch(e) {
      const t = e.resp ? webdavErrText(e.resp) : '';
      const m = e.message + (t ? '：' + t : '');
      _handleCloudSyncFailure('up', m, force === true);
      return { ok: false, msg: m };
    }
  }
  async function cloudSyncDown(force) {
    const cfg = getConfig();
    const cs = cfg.cloudSync || {};
    if (!force && !cs.enabled) return { ok: false, msg: '自动同步未开启' };
    const p = getCloudProvider(cs.type);
    if (cs.type === 'webdav') {
      if (!cs.server || !cs.username) return { ok: false, msg: '服务器/用户名未填写' };
    } else if (cs.type === 'gist') {
      if (!cs.gistToken) return { ok: false, msg: 'GitHub 访问令牌未填写' };
    } else {
      if (!cs.oauthToken) return { ok: false, msg: '访问令牌未填写' };
    }
    try {

      const mainName = (cs.path || NC_CFG_PATH).split('/').pop() || 'netclean-config-v6.json';
      let content = '';
      if (cs.type === 'webdav') {
        const r = await webdavRequest({ method: 'GET' });
        if (r.status === 404) return _cloudSyncDownFail(force, '云端暂无配置文件（先用「上传到云端」创建）');
        if (r.status === 401) return _cloudSyncDownFail(force, 'HTTP 401：账号或密码错误（坚果云需用「应用密码」而非登录密码）');
        if (r.status < 200 || r.status >= 300) return _cloudSyncDownFail(force, NC_DL_FAIL + r.status);
        content = ncReadResp(r);

        try {
          const _downTag = ncWebdavStrongEtag(ncRespHeader(r, 'ETag'));
          if (_downTag) _ncWebdavEtag = { path: (cs.path || NC_CFG_PATH), tag: _downTag };
        } catch (e) {}
      } else {
        const listRes = await p.list(cfg);
        if (!listRes.ok) return _cloudSyncDownFail(force, listRes.msg);
        const item = listRes.files.find(f => f.name === mainName);
        if (!item) return _cloudSyncDownFail(force, '云端未找到主配置文件 ' + mainName);
        const r = await p.importItem(cfg, item);
        if (!r.ok) return _cloudSyncDownFail(force, r.msg);
        content = r.content;
      }
      if (content.slice(0, 5) === 'enc2:' || content.slice(0, 4) === 'enc:') {
        if (!cs.password) return _cloudSyncDownFail(force, '云端配置是加密格式，但本机未填写同步密码。请先在上方「密码 / 应用密码」填入与上传时相同的密码，再点「从云端下载」');
        try { content = await ncDecryptConfig(content, cs.password); }
        catch (de) { return _cloudSyncDownFail(force, '解密失败：' + ((de && de.message) || de)); }
      }
      let cloudCfg;
      try { cloudCfg = JSON.parse(content); }
      catch(pe) { return _cloudSyncDownFail(force, '云端配置解析失败：' + (cs.password ? '解密后不是合法 JSON，通常是同步密码与备份时不一致' : '云端内容不是合法 JSON') + '（' + pe.message + '）'); }
      if (!cloudCfg || typeof cloudCfg !== 'object') return _cloudSyncDownFail(force, '云端配置格式异常');
      const localCfg = getConfig();

      if (!force) {
        const localT = Number(localCfg.modifiedAt) || 0;
        const cloudT = Number(cloudCfg.modifiedAt) || 0;

        if (!localT) {
          try { dbg('[NetClean] 自动同步：本地配置缺少 modifiedAt，跳过自动下载以保护本地。'); } catch(e) {}
          return { ok: true, msg: '本地配置缺少时间戳，已跳过自动下载' };
        }

        if (!cloudT || localT >= cloudT) {
          try { dbg('[NetClean] 自动同步：本地不早于云端（本地 ' + new Date(localT).toLocaleString() + ' / 云端 ' + (cloudT ? new Date(cloudT).toLocaleString() : '无') + '），跳过自动下载。'); } catch(e) {}

          try { scheduleCloudSyncUp(); } catch (e) {}
          return { ok: true, msg: '本地配置不早于云端，已跳过自动下载' };
        }
      }
      const localSync = JSON.parse(JSON.stringify(localCfg.cloudSync || {}));
      const downed = Object.assign({}, cloudCfg, { cloudSync: Object.assign({}, localSync, cloudCfg.cloudSync || {}, { password: localSync.password }) });
      const merged = ncParseImported(downed).cfg;
      if (!cloudCfg.ui && localCfg.ui) merged.ui = JSON.parse(JSON.stringify(localCfg.ui));
      merged.cloudSync.lastSync = Date.now();

      const _localT2 = Number(localCfg.modifiedAt) || 0;
      const _cloudT2 = Number(cloudCfg.modifiedAt) || 0;
      merged.modifiedAt = Math.max(_localT2, _cloudT2, Date.now());
      merged.cloudSync.lastSyncOk = true;
      merged.cloudSync.lastSyncError = '';
      writeConfig(merged, true);
      _clearCloudSyncFailure();
      return { ok: true, msg: '已从云端下载并合并到本地配置' };
    } catch(e) {
      const t = e.resp ? webdavErrText(e.resp) : '';
      return _cloudSyncDownFail(force, e.message + (t ? '：' + t : ''));
    }
  }

  function webdavDirOfPath(p) {
    let s = (p || '').trim().replace(/[\\]+/g, '/').replace(/^\//, '');
    const parts = s.split('/'); parts.pop();
    return parts.length ? '/' + parts.join('/') + '/' : '/';
  }

  function webdavResolveUrl(url, server) {
    if (!url) return url;
    if (/^https?:\/\//i.test(url)) return url;
    let base = (server || '').trim().replace(/[\\]+/g, '/');
    if (!/^https?:\/\//i.test(base)) base = 'https://' + base;
    let origin;
    try { origin = new URL(base).origin; }
    catch(e) { origin = base.replace(/^(https?:\/\/[^\/]+).*$/i, '$1'); }
    if (!origin) return url;
    return origin + (url.charAt(0) === '/' ? '' : '/') + url;
  }
  function webdavRequestUrl(url, opts) {
    opts = opts || {};
    return new Promise((resolve, reject) => {
      const cs = getConfig().cloudSync || {};
      if (!cs.username) { reject(new Error('请先填写用户名')); return; }
      try { ncNetLog(webdavResolveUrl(url, cs.server), 'cloud'); } catch (e) {}
      GM_xmlhttpRequest({
        method: opts.method || 'GET',
        url: webdavResolveUrl(url, cs.server),
        headers: Object.assign({
          'Authorization': webdavAuthHeader(cs.username, cs.password || ''),
          'Content-Type': opts.contentType || 'application/octet-stream'
        }, opts.headers || {}),
        data: opts.data,
        responseType: opts.responseType || 'text',
        timeout: opts.timeout || 15000,
        onload: r => resolve(r),

        onerror: r => reject(Object.assign(new Error('网络请求失败'
          + (r && r.status ? ' HTTP ' + r.status : NC_NO_RESP)),
          { resp: r })),
        ontimeout: () => reject(new Error('请求超时'))
      });
    });
  }

  function _nse(elem, name) {
    try {
      const n = elem.getElementsByTagNameNS('*', name);
      if (n && n.length) return n;
    } catch (e) {  }
    return elem.getElementsByTagName(name);
  }
  function parsePropfindResponse(xmlText) {
    const out = [];
    let doc;
    try { doc = new DOMParser().parseFromString(xmlText || '', 'application/xml'); }
    catch(e) { return out; }
    if (_nse(doc, 'parsererror').length) return out;
    const responses = _nse(doc, 'response');
    for (let i = 0; i < responses.length; i++) {
      const r = responses[i];

      if (_nse(r, 'collection').length) continue;
      const hrefNode = _nse(r, 'href')[0];
      if (!hrefNode) continue;
      const href = (hrefNode.textContent || '').trim();
      if (!href) continue;
      const lenNode = _nse(r, 'getcontentlength')[0];
      const size = lenNode ? (parseInt(lenNode.textContent || '0', 10) || 0) : 0;
      const lmNode = _nse(r, 'getlastmodified')[0];
      const mtime = lmNode ? new Date(lmNode.textContent || 0) : null;
      out.push({ href, size, mtime: mtime && !isNaN(mtime.getTime()) ? mtime.getTime() : 0 });
    }
    return out;
  }
  function openCloudBackupManager() {
    const cfg = getConfig();
    const cs = cfg.cloudSync || {};
    const provider = getCloudProvider(cs.type);
    const old = document.getElementById('zk-bk-mgr'); if (old) old.remove();
    if (!document.getElementById('zk-bk-mgr-style')) {
      const st = document.createElement('style');
      st.id = 'zk-bk-mgr-style';
      st.textContent = BK_MGR_CSS;
      document.head.appendChild(st);
    }
    const wrap = document.createElement('div');
    wrap.id = 'zk-bk-mgr';

    wrap.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483647;background:rgba(15,23,42,.55);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;';
    const provName = (provider.label || '云备份').split('（')[0];
    const box = document.createElement('div');
    box.className = 'zk-bk-mgr-box';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', '管理云备份');

    box.style.cssText = 'background:rgba(255,255,255,.66);backdrop-filter:blur(28px) saturate(1.7);-webkit-backdrop-filter:blur(28px) saturate(1.7);border:1px solid rgba(255,255,255,.55);border-radius:16px;width:680px;max-width:94vw;max-height:86vh;display:flex;flex-direction:column;box-shadow:0 20px 60px rgba(0,0,0,.3),inset 0 1px 0 rgba(255,255,255,.55);overflow:hidden;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","Microsoft YaHei",sans-serif;color:#1f2937;';
    box.innerHTML = '<div class="zk-bk-mgr-head"><h3>📋 管理 ' + escHtml(provName) + ' 备份</h3><button class="zk-bk-mgr-close" title="关闭">×</button></div>'
      + '<div class="zk-bk-mgr-body"><div class="zk-bk-mgr-status">正在加载云端文件列表…</div></div>'
      + '<div class="zk-bk-mgr-foot">备份文件命名规则为 netclean-backup-YYYYMMDD-HHMMSS.json；「导入」会覆盖当前本地配置。</div>';
    wrap.appendChild(box);
    document.body.appendChild(wrap);
    dbg('[openCloudBackupManager] mounted #zk-bk-mgr:', !!document.getElementById('zk-bk-mgr'), '| parent:', wrap.parentElement && wrap.parentElement.tagName);

    try { ncSyncUiDarkClass(); } catch (e) {}
    const closeMgr = () => { document.removeEventListener('keydown', onBkEsc, true); wrap.remove(); };

    const onBkEsc = (e) => { if (e && e.key === 'Escape' && !document.getElementById('zk-dlg')) { e.stopImmediatePropagation(); closeMgr(); } };
    document.addEventListener('keydown', onBkEsc, true);
    wrap.querySelector('.zk-bk-mgr-close').onclick = closeMgr;
    wrap.addEventListener('click', (e) => { if (e.target === wrap) closeMgr(); });
    const body = wrap.querySelector('.zk-bk-mgr-body');
    function setStatus(msg, type) {
      body.innerHTML = '<div class="zk-bk-mgr-status" style="color:' + (type === 'err' ? '#ef4444' : '#64748b') + '">' + escHtml(msg) + '</div>';
    }
    function fmtSize(n) {
      if (!n) return '0 B';
      if (n < 1024) return n + ' B';
      if (n < 1024*1024) return (n/1024).toFixed(1) + ' KB';
      return (n/1024/1024).toFixed(2) + ' MB';
    }
    function fmtTime(ts) {
      if (!ts) return '—';
      try { return new Date(ts).toLocaleString('zh-CN', { hour12: false }); } catch(e) { return '—'; }
    }
    async function reload() {
      setStatus('正在加载云端文件列表…');
      let res;
      try {
        res = await cloudBackupList();
      } catch (e) {
        console.error('[openCloudBackupManager] list error:', e && e.stack || e);
        setStatus('加载失败：' + (e && e.message || e), 'err');
        return;
      }
      if (!res.ok) { setStatus(res.msg, 'err'); return; }
      if (!res.files.length) { setStatus('该目录下暂无文件。可点下方「➕ 立即备份当前配置」创建第一个云备份。', ''); return; }
      renderList(res.files, res.mainName);
    }
    function renderList(files, mainName) {
      body.innerHTML = '<div class="zk-bk-mgr-list">'
        + files.map(f => {
          const name = f.name || decodeURIComponent((String(f.raw && f.raw.href || f.id || '').split('/').pop() || f.id || ''));
          const isMain = mainName && name === mainName;
          return '<div class="zk-bk-mgr-item" data-id="' + escHtml(f.id) + '">'
            + '<div class="zk-bk-mgr-name">' + escHtml(name) + (isMain ? '<span class="zk-bk-mgr-tag">当前自动同步</span>' : '') + '<div class="zk-bk-mgr-meta">' + fmtSize(f.size) + ' · ' + fmtTime(f.mtime) + '</div></div>'
            + '<div class="zk-bk-mgr-ops">'
            +   '<button class="zk-bk-mgr-btn zk-bk-import">导入</button>'
            +   '<button class="zk-bk-mgr-btn zk-bk-dl">下载</button>'
            +   '<button class="zk-bk-mgr-btn danger zk-bk-del">删除</button>'
            + '</div></div>';
        }).join('')
        + '<div class="zk-bk-mgr-foot-row" style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;padding:10px;border:1px dashed rgba(148,163,184,.45);border-radius:10px;background:transparent">'
        +   '<button class="zk-bk-mgr-btn zk-bk-mgr-refresh">🔄 刷新列表</button>'
        +   '<button class="zk-bk-mgr-btn zk-bk-create">➕ 立即备份当前配置</button>'
        + '</div></div>';

      function wrapBtn(btn, busyText, restoreText, fn) {
        if (!btn) return;
        btn.onclick = async () => {
          if (btn.disabled) return;
          btn.disabled = true;
          btn.textContent = busyText;
          try { await fn(); }
          catch (e) {
            try { await zkAlert('操作失败：' + ((e && e.message) || e), { title: '操作失败', danger: true }); } catch (x) {}
            try { console.error('[NetClean] 云备份管理按钮异常:', e && e.stack || e); } catch (x) {}
          }
          finally {
            try { btn.disabled = false; btn.textContent = restoreText; } catch (e) {}
          }
        };
      }
      body.querySelectorAll('.zk-bk-mgr-item').forEach((itemEl, idx) => {
        const item = files[idx];
        const name = item.name;
        wrapBtn(itemEl.querySelector('.zk-bk-import'), '导入中…', '导入', async () => {
          if (!(await zkConfirm('从云备份「' + name + '」导入将覆盖当前本地配置，确定继续？', { title: t('sec.导入云备份'), okText: '确定导入', danger: false }))) return;
          const r = await cloudBackupImport(item);
          if (r.ok) { await zkAlert(r.msg, { title: '导入成功' }); } else { await zkAlert(r.msg, { title: '导入失败', danger: true }); }
          if (r.ok) reload();
        });
        wrapBtn(itemEl.querySelector('.zk-bk-dl'), '下载中…', '下载', async () => {
          const r = await cloudBackupDownload(item, name);
          if (!r.ok) await zkAlert(r.msg, { title: t('sec.下载失败'), danger: true });
        });
        wrapBtn(itemEl.querySelector('.zk-bk-del'), '删除中…', '删除', async () => {
          if (!(await zkConfirm('确定从云端删除「' + name + '」？此操作不可撤销。', { title: t('sec.删除云备份'), okText: '确定删除', danger: true }))) return;
          const r = await cloudBackupDelete(item);
          await zkAlert(r.msg, { title: r.ok ? '删除成功' : '删除失败', danger: !r.ok });
          reload();
        });
      });
      wrapBtn(body.querySelector('.zk-bk-mgr-refresh'), '刷新中…', '🔄 刷新列表', () => reload());
      wrapBtn(body.querySelector('.zk-bk-create'), '备份中…', '➕ 立即备份当前配置', async () => {
        const r = await cloudBackupCreate();
        await zkAlert(r.msg, { title: r.ok ? '备份成功' : '备份失败', danger: !r.ok });
        if (r.ok) reload();
      });
    }
    reload().catch(e => { console.error('[openCloudBackupManager] reload rejected:', e && e.stack || e); setStatus('加载失败：' + (e && e.message || e), 'err'); });
  }

  function openCloudBackupManagerUi() {

    try { zkToast(t('toast.opening'), { dur: 1500 }); } catch (e) {  }
    let done = false;
    setTimeout(() => {
      if (!done && !document.getElementById('zk-bk-mgr')) {
        zkAlert('云备份管理窗口没能打开。\n\n可能是当前页面的安全策略限制，或浏览器插件拦截了弹窗。\n建议：刷新页面后重试，或换一个普通网页再试。', { title: t('sec.打开失败') });
        console.error('[openCloudBackupManager] timeout: modal not mounted after 1.5s');
      }
    }, 1500);
    (async () => {
      try {
        await openCloudBackupManager();
        done = true;
      } catch (e) {
        done = true;
        console.error('[openCloudBackupManager] error:', e && e.stack || e);
        zkAlert('打开云备份管理失败。\n\n请刷新页面后重试；若仍失败，可在油猴菜单里反馈该问题。', { title: t('sec.打开失败') });
        try { zkToast(t('toast.openFailed') + (e && e.message || e), { type: 'err', dur: 4000 }); } catch (e2) {}
      }
    })();
  }

  const BK_MGR_CSS = ''
    + '.zk-bk-mgr{position:fixed;inset:0;background:rgba(15,23,42,.55);z-index:2147483647;display:flex;align-items:center;justify-content:center;animation:zkBkFade .2s ease}'
    + '@keyframes zkBkFade{from{opacity:0}to{opacity:1}}'

    + '.zk-bk-mgr-box{border-radius:16px;width:680px;max-width:94vw;max-height:86vh;display:flex;flex-direction:column;overflow:hidden;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","Microsoft YaHei",sans-serif;color:#1f2937}'
    + '.zk-bk-mgr-head{padding:16px 20px;border-bottom:1px solid rgba(15,23,42,.08);display:flex;align-items:center;gap:10px}'
    + '.zk-bk-mgr-head h3{margin:0;font-size:16px;flex:1}'
    + '.zk-bk-mgr-close{width:30px;height:30px;border:1px solid rgba(255,255,255,.62);background:rgba(255,255,255,.34);border-radius:50%;cursor:pointer;font-size:18px;color:#64748b;line-height:30px}'
    + '.zk-bk-mgr-close:hover{background:rgba(255,255,255,.55)}'
    + '.zk-bk-mgr-body{flex:1;overflow-y:auto;padding:12px 20px}'
    + '.zk-bk-mgr-list{display:flex;flex-direction:column;gap:8px}'
    + '.zk-bk-mgr-item{display:flex;align-items:center;gap:10px;padding:10px 12px;border:1px solid rgba(255,255,255,.5);border-radius:10px;background:rgba(255,255,255,.22);font-size:13px;flex-wrap:wrap}'
    + '.zk-bk-mgr-item:hover{border-color:#1677ff;background:rgba(255,255,255,.55)}'
    + '.zk-bk-mgr-name{flex:1;min-width:0;font-weight:600;color:#0f172a;word-break:break-all}'
    + '.zk-bk-mgr-meta{font-size:11px;color:#94a3b8;margin-top:2px;font-weight:400}'
    + '.zk-bk-mgr-tag{display:inline-block;font-size:10px;padding:1px 6px;border-radius:8px;background:rgba(22,119,255,.12);color:#1677ff;margin-left:6px;vertical-align:middle;font-weight:500}'
    + '.zk-bk-mgr-ops{display:flex;gap:6px;flex-shrink:0;flex-wrap:wrap}'
    + '.zk-bk-mgr-btn{border:1px solid rgba(255,255,255,.62);background:rgba(255,255,255,.34);color:#475569;padding:5px 10px;border-radius:7px;cursor:pointer;font-size:12px}'
    + '.zk-bk-mgr-btn:hover{border-color:#1677ff;color:#1677ff}'
    + '.zk-bk-mgr-btn.danger:hover{background:#ef4444;border-color:#ef4444;color:#fff}'
    + '.zk-bk-mgr-status{padding:20px;text-align:center;color:#64748b;font-size:13px}'
    + '.zk-bk-mgr-foot{padding:10px 20px;border-top:1px solid rgba(15,23,42,.08);background:rgba(255,255,255,.14);font-size:11px;color:#94a3b8;line-height:1.6}'

    + '@media (max-width:560px){.zk-bk-mgr-head{padding:14px 16px}.zk-bk-mgr-body{padding:10px 14px}.zk-bk-mgr-foot{padding:10px 14px}.zk-bk-mgr-item{padding:10px}.zk-bk-mgr-ops{width:100%}}';

  function ncCloudRequest(token, opts, auth) {
    return new Promise((resolve, reject) => {
      const headers = Object.assign({}, auth || {}, opts.headers || {});
      if (opts.json) headers['Content-Type'] = NC_JSON;
      try { ncNetLog(opts.url, 'cloud'); } catch (e) {}
      GM_xmlhttpRequest({
        method: opts.method || 'GET', url: opts.url, headers: headers,
        data: opts.data, responseType: opts.responseType || 'text', timeout: opts.timeout || 20000,
        onload: r => resolve(r),
        onerror: r => reject(Object.assign(new Error('网络请求失败'
          + (r && r.status ? ' HTTP ' + r.status : NC_NO_RESP)),
          { resp: r })),
        ontimeout: () => reject(new Error('请求超时'))
      });
    });
  }
  function ncCloudDownloadBlob(content, filename, type) {
    const blob = new Blob([content], { type: type || NC_JSON });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = filename || 'netclean-backup.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }
  const CLOUD_PROVIDERS = {
    webdav: {
      label: 'WebDAV（坚果云 / Nextcloud / OwnCloud）',
      fields: [
        { key: 'server', label: '服务器地址', type: 'text', placeholder: 'https://dav.jianguoyun.com/dav/', help: '坚果云固定填 https://dav.jianguoyun.com/dav/' },
        { key: 'username', label: '用户名', type: 'text', placeholder: '坚果云邮箱 / 用户名', help: '' },
        { key: 'password', label: '密码 / 应用密码', type: 'password', placeholder: '坚果云「应用密码」', help: '不是网页登录密码，需在坚果云安全设置里生成' },
        { key: 'path', label: '远程路径', type: 'text', placeholder: NC_CFG_PATH, help: '主配置文件路径；备份文件会放在其所在目录' },
        { key: 'protect', label: '密码保护（AES-GCM 真加密）', type: 'switch', help: '用上方密码对上传内容做 AES-GCM 加密（PBKDF2 派生密钥，浏览器原生 WebCrypto，不引库）' }
      ],
      async test(cfg) {
        const cs = cfg.cloudSync || {};
        if (!cs.server || !cs.username) return { ok: false, msg: '请填写服务器地址与用户名' };
        try {
          await webdavEnsureDirs(cs.path);
          const r = await webdavRequest({ method: 'PROPFIND', path: webdavDirOfPath(cs.path), headers: { Depth: '0' }, timeout: 15000 });
          if (r.status === 401 || r.status === 403) return { ok: false, msg: '账号或密码错误（坚果云请用「应用密码」）' };
          if (r.status < 200 || r.status >= 300) return { ok: false, msg: '连接失败 HTTP ' + r.status };
          return { ok: true, msg: 'WebDAV 连接正常' };
        } catch(e) { return { ok: false, msg: e.message }; }
      },
      async list(cfg) {
        const cs = cfg.cloudSync || {};
        if (!cs.server || !cs.username) return { ok: false, msg: '请填写服务器地址与用户名' };
        try {
          await webdavEnsureDirs(cs.path);
          const dir = webdavDirOfPath(cs.path);
          const r = await webdavRequest({ method: 'PROPFIND', path: dir, headers: { Depth: '1' }, timeout: 15000 });
          if (r.status === 401 || r.status === 403) return { ok: false, msg: '账号或密码错误' };
          if (r.status < 200 || r.status >= 300) return { ok: false, msg: '列出文件失败 HTTP ' + r.status };
          const files = parsePropfindResponse(r.responseText || r.response || '').map(f => ({ id: f.href, name: decodeURIComponent(f.href.split('/').pop() || f.href), size: f.size, mtime: f.mtime, raw: f }));
          const mainName = (cs.path || '').split('/').pop();
          return { ok: true, files, dir, mainName };
        } catch(e) { return { ok: false, msg: e.message }; }
      },
      async create(cfg, body, filename) {
        const cs = cfg.cloudSync || {};
        if (!cs.server || !cs.username) return { ok: false, msg: '请填写服务器地址与用户名' };
        try {
          const dir = webdavDirOfPath(cs.path);
          const fullPath = (dir === '/' ? '/' : dir) + filename;
          await webdavEnsureDirs(fullPath);

          const hdrs = {};
          if (_ncWebdavEtag.path === fullPath && _ncWebdavEtag.tag) hdrs['If-Match'] = _ncWebdavEtag.tag;
          const r = await webdavRequest({ method: 'PUT', path: fullPath, data: body, contentType: 'text/plain; charset=utf-8', headers: hdrs });
          if (r.status === 412) {
            _ncWebdavEtag = { path: '', tag: '' };
            return { ok: false, msg: '云端配置已被另一台设备改过（412），请先点「从云端下载」合并后再上传，避免覆盖对方的改动' };
          }
          if (r.status >= 200 && r.status < 300) {
            const _et = ncWebdavStrongEtag(ncRespHeader(r, 'ETag'));
            if (_et) _ncWebdavEtag = { path: fullPath, tag: _et };
            return { ok: true, msg: '已备份到云端：' + filename, id: fullPath };
          }
          return { ok: false, msg: '备份失败 HTTP ' + r.status };
        } catch(e) { return { ok: false, msg: e.message }; }
      },
      async importItem(cfg, item) {
        const cs = cfg.cloudSync || {};
        try {
          const r = await webdavRequestUrl(item.raw.href, { method: 'GET' });
          if (r.status < 200 || r.status >= 300) return { ok: false, msg: NC_DL_FAIL + r.status };
          return { ok: true, content: ncReadResp(r) };
        } catch(e) { return { ok: false, msg: e.message }; }
      },
      async deleteItem(cfg, item) {
        try {
          const r = await webdavRequestUrl(item.raw.href, { method: 'DELETE' });
          if (r.status === 204 || r.status === 200 || (r.status >= 200 && r.status < 300)) return { ok: true, msg: '已删除' };
          return { ok: false, msg: '删除失败 HTTP ' + r.status };
        } catch(e) { return { ok: false, msg: e.message }; }
      },
      async downloadItem(cfg, item, filename) {
        try {
          const r = await webdavRequestUrl(item.raw.href, { method: 'GET', responseType: 'arraybuffer' });
          if (r.status < 200 || r.status >= 300) return { ok: false, msg: NC_DL_FAIL + r.status };
          ncCloudDownloadBlob(r.response, filename, 'application/octet-stream');
          return { ok: true, msg: '已下载到磁盘' };
        } catch(e) { return { ok: false, msg: e.message }; }
      }
    },
    gist: {
      label: 'GitHub Gist（GitHub 访问令牌）',
      fields: [
        { key: 'gistToken', label: 'GitHub 访问令牌', type: 'password', placeholder: 'ghp_xxxxxxxxxxxxxxxxxxxx', help: '在 GitHub Settings → Developer settings → Personal access tokens 生成，只需 gists 权限' },
        { key: 'gistDescription', label: 'Gist 描述', type: 'text', placeholder: 'NetClean config backup', help: '新建 Gist 时使用的描述，方便在 GitHub 上识别' }
      ],
            async _request(token, opts) { return ncCloudRequest(token, opts, { 'Authorization': 'token ' + token, 'Accept': 'application/vnd.github+json', 'Content-Type': NC_JSON }); },
      async test(cfg) {
        const cs = cfg.cloudSync || {};
        if (!cs.gistToken) return { ok: false, msg: '请填写 GitHub 访问令牌' };
        try {
          const r = await this._request(cs.gistToken, { url: 'https://api.github.com/user', method: 'GET' });
          if (r.status === 401) return { ok: false, msg: '令牌无效或已过期' };
          if (r.status < 200 || r.status >= 300) return { ok: false, msg: '连接失败 HTTP ' + r.status };
          const u = ncSafeJsonParse(r.responseText || '{}');
          return { ok: true, msg: 'GitHub 连接正常（' + (u.login || 'unknown') + '）' };
        } catch(e) { return { ok: false, msg: e.message }; }
      },
      async list(cfg) {
        const cs = cfg.cloudSync || {};
        if (!cs.gistToken) return { ok: false, msg: '请填写 GitHub 访问令牌' };
        try {
          const r = await this._request(cs.gistToken, { url: 'https://api.github.com/gists?per_page=100', method: 'GET' });
          if (r.status < 200 || r.status >= 300) return { ok: false, msg: '列出 Gist 失败 HTTP ' + r.status };
          const gists = ncSafeJsonParse(r.responseText || '[]');
          const files = [];
          gists.forEach(g => {
            const fname = Object.keys(g.files || {})[0];
            const f = fname ? g.files[fname] : null;
            if (f && /^netclean-(backup|config)/i.test(f.filename || '')) {
              files.push({ id: g.id, name: f.filename, size: f.size || 0, mtime: new Date(g.updated_at || g.created_at).getTime(), raw: g });
            }
          });
          return { ok: true, files, mainName: null };
        } catch(e) { return { ok: false, msg: e.message }; }
      },
      async create(cfg, body, filename) {
        const cs = cfg.cloudSync || {};
        if (!cs.gistToken) return { ok: false, msg: '请填写 GitHub 访问令牌' };
        try {
          const payload = JSON.stringify({ description: cs.gistDescription || 'NetClean config backup', public: false, files: { [filename]: { content: body } } });
          const r = await this._request(cs.gistToken, { url: 'https://api.github.com/gists', method: 'POST', data: payload });
          if (r.status < 200 || r.status >= 300) return { ok: false, msg: '创建 Gist 失败 HTTP ' + r.status };
          const g = ncSafeJsonParse(r.responseText || '{}');
          return { ok: true, msg: '已备份到 Gist：' + (g.id || filename), id: g.id };
        } catch(e) { return { ok: false, msg: e.message }; }
      },
      async importItem(cfg, item) {
        const cs = cfg.cloudSync || {};
        try {
          const r = await this._request(cs.gistToken, { url: 'https://api.github.com/gists/' + item.id, method: 'GET' });
          if (r.status < 200 || r.status >= 300) return { ok: false, msg: '读取 Gist 失败 HTTP ' + r.status };
          const g = ncSafeJsonParse(r.responseText || '{}');
          const fname = item.name;
          const f = (g.files && g.files[fname]) || Object.values(g.files || {})[0];
          if (!f) return { ok: false, msg: 'Gist 中未找到备份文件' };
          return { ok: true, content: f.content || '' };
        } catch(e) { return { ok: false, msg: e.message }; }
      },
      async deleteItem(cfg, item) {
        const cs = cfg.cloudSync || {};
        try {
          const r = await this._request(cs.gistToken, { url: 'https://api.github.com/gists/' + item.id, method: 'DELETE' });
          if (r.status === 204 || r.status === 200 || (r.status >= 200 && r.status < 300)) return { ok: true, msg: '已删除' };
          return { ok: false, msg: '删除失败 HTTP ' + r.status };
        } catch(e) { return { ok: false, msg: e.message }; }
      },
      async downloadItem(cfg, item, filename) {
        const r = await this.importItem(cfg, item);
        if (!r.ok) return r;
        ncCloudDownloadBlob(r.content, filename, NC_JSON);
        return { ok: true, msg: '已下载到磁盘' };
      }
    },
    dropbox: {
      label: 'Dropbox（访问令牌）',
      fields: [
        { key: 'oauthToken', label: 'Dropbox 访问令牌', type: 'password', placeholder: 'sl.xxxxxxxxxxxxxxxxxxxxxxxx', help: '在 https://www.dropbox.com/developers/apps 创建 App 并生成访问令牌，或从授权回调网址中复制 access_token=' },
        { key: 'oauthFolder', label: '远程文件夹', type: 'text', placeholder: '/netclean-backups', help: '备份文件存放路径，不存在会自动创建' }
      ],
            async _request(token, opts) { return ncCloudRequest(token, opts, { 'Authorization': 'Bearer ' + token }); },
      _folder(cfg) { return (cfg.cloudSync || {}).oauthFolder || '/netclean-backups'; },
      _path(cfg, filename) { return this._folder(cfg) + '/' + filename; },
      async test(cfg) {
        const cs = cfg.cloudSync || {};
        if (!cs.oauthToken) return { ok: false, msg: '请填写 Dropbox 访问令牌' };
        try {
          const r = await this._request(cs.oauthToken, { url: 'https://api.dropboxapi.com/2/users/get_current_account', method: 'POST', json: true, data: 'null' });
          if (r.status === 401) return { ok: false, msg: '访问令牌无效或已过期' };
          if (r.status < 200 || r.status >= 300) return { ok: false, msg: '连接失败 HTTP ' + r.status };
          return { ok: true, msg: 'Dropbox 连接正常' };
        } catch(e) { return { ok: false, msg: e.message }; }
      },
      async list(cfg) {
        const cs = cfg.cloudSync || {};
        if (!cs.oauthToken) return { ok: false, msg: '请填写 Dropbox 访问令牌' };
        const folder = this._folder(cfg);
        try {
          const r = await this._request(cs.oauthToken, { url: 'https://api.dropboxapi.com/2/files/list_folder', method: 'POST', json: true, data: JSON.stringify({ path: folder === '/' ? '' : folder }) });
          if (r.status < 200 || r.status >= 300) return { ok: false, msg: '列出文件失败 HTTP ' + r.status + ' ' + (r.responseText || '') };
          const data = ncSafeJsonParse(r.responseText || '{}');
          const files = (data.entries || []).filter(e => e['.tag'] === 'file' && /^netclean-(backup|config)/i.test(e.name)).map(e => ({ id: e.id, name: e.name, size: e.size || 0, mtime: new Date(e.client_modified || e.server_modified).getTime(), raw: e }));
          return { ok: true, files, mainName: null };
        } catch(e) { return { ok: false, msg: e.message }; }
      },
      async create(cfg, body, filename) {
        const cs = cfg.cloudSync || {};
        if (!cs.oauthToken) return { ok: false, msg: '请填写 Dropbox 访问令牌' };
        try {

          const r = await this._request(cs.oauthToken, {
            url: 'https://content.dropboxapi.com/2/files/upload',
            method: 'POST',
            headers: { 'Dropbox-API-Arg': JSON.stringify({ path: this._path(cfg, filename), mode: 'add', autorename: true, mute: true }) },
            data: body
          });
          if (r.status === 409) {

            await this._request(cs.oauthToken, { url: 'https://api.dropboxapi.com/2/files/create_folder_v2', method: 'POST', json: true, data: JSON.stringify({ path: this._folder(cfg), autorename: false }) });
            const r2 = await this._request(cs.oauthToken, {
              url: 'https://content.dropboxapi.com/2/files/upload',
              method: 'POST',
              headers: { 'Dropbox-API-Arg': JSON.stringify({ path: this._path(cfg, filename), mode: 'add', autorename: true, mute: true }) },
              data: body
            });
            if (r2.status < 200 || r2.status >= 300) return { ok: false, msg: '备份失败 HTTP ' + r2.status };
          } else if (r.status < 200 || r.status >= 300) {
            return { ok: false, msg: '备份失败 HTTP ' + r.status };
          }
          return { ok: true, msg: '已备份到 Dropbox：' + filename };
        } catch(e) { return { ok: false, msg: e.message }; }
      },
      async importItem(cfg, item) {
        const cs = cfg.cloudSync || {};
        try {
          const r = await this._request(cs.oauthToken, {
            url: 'https://content.dropboxapi.com/2/files/download',
            method: 'POST',
            headers: { 'Dropbox-API-Arg': JSON.stringify({ path: item.raw.path_lower || item.raw.path_display }) }
          });
          if (r.status < 200 || r.status >= 300) return { ok: false, msg: NC_DL_FAIL + r.status };
          return { ok: true, content: ncReadResp(r) };
        } catch(e) { return { ok: false, msg: e.message }; }
      },
      async deleteItem(cfg, item) {
        const cs = cfg.cloudSync || {};
        try {
          const r = await this._request(cs.oauthToken, { url: 'https://api.dropboxapi.com/2/files/delete_v2', method: 'POST', json: true, data: JSON.stringify({ path: item.raw.path_lower || item.raw.path_display }) });
          if (r.status < 200 || r.status >= 300) return { ok: false, msg: '删除失败 HTTP ' + r.status };
          return { ok: true, msg: '已删除' };
        } catch(e) { return { ok: false, msg: e.message }; }
      },
      async downloadItem(cfg, item, filename) {
        const cs = cfg.cloudSync || {};
        try {
          const r = await this._request(cs.oauthToken, {
            url: 'https://content.dropboxapi.com/2/files/download',
            method: 'POST',
            headers: { 'Dropbox-API-Arg': JSON.stringify({ path: item.raw.path_lower || item.raw.path_display }) },
            responseType: 'arraybuffer'
          });
          if (r.status < 200 || r.status >= 300) return { ok: false, msg: NC_DL_FAIL + r.status };
          ncCloudDownloadBlob(r.response, filename, NC_JSON);
          return { ok: true, msg: '已下载到磁盘' };
        } catch(e) { return { ok: false, msg: e.message }; }
      }
    },
    onedrive: {
      label: 'OneDrive（访问令牌）',
      fields: [
        { key: 'oauthToken', label: 'OneDrive 访问令牌', type: 'password', placeholder: 'Ewxxxxxxxxxxxxxxxxxxxx', help: '在 https://portal.azure.com/#blade/Microsoft_AAD_RegisteredApps 注册应用并获取令牌，或从授权回调网址复制 access_token=' },
        { key: 'oauthFolder', label: '远程文件夹', type: 'text', placeholder: '/netclean-backups', help: '位于 OneDrive 根目录下的文件夹路径' }
      ],
      _base: 'https://graph.microsoft.com/v1.0/me/drive/root:',
      _itemUrl(cfg, filename) {
        const folder = (cfg.cloudSync || {}).oauthFolder || '/netclean-backups';
        const path = folder + '/' + filename;
        return this._base + encodeURIComponent(path).replace(/%2F/g, '/');
      },
            async _request(token, opts) { return ncCloudRequest(token, opts, { 'Authorization': 'Bearer ' + token }); },
      async test(cfg) {
        const cs = cfg.cloudSync || {};
        if (!cs.oauthToken) return { ok: false, msg: '请填写 OneDrive 访问令牌' };
        try {
          const r = await this._request(cs.oauthToken, { url: 'https://graph.microsoft.com/v1.0/me', method: 'GET' });
          if (r.status === 401) return { ok: false, msg: '访问令牌无效或已过期' };
          if (r.status < 200 || r.status >= 300) return { ok: false, msg: '连接失败 HTTP ' + r.status };
          return { ok: true, msg: 'OneDrive 连接正常' };
        } catch(e) { return { ok: false, msg: e.message }; }
      },
      async list(cfg) {
        const cs = cfg.cloudSync || {};
        if (!cs.oauthToken) return { ok: false, msg: '请填写 OneDrive 访问令牌' };
        const folder = cs.oauthFolder || '/netclean-backups';
        try {
          const url = this._base + encodeURIComponent(folder).replace(/%2F/g, '/') + ':/children';
          const r = await this._request(cs.oauthToken, { url, method: 'GET' });
          if (r.status < 200 || r.status >= 300) return { ok: false, msg: '列出文件失败 HTTP ' + r.status };
          const data = ncSafeJsonParse(r.responseText || '{}');
          const files = (data.value || []).filter(e => e.file && /^netclean-(backup|config)/i.test(e.name)).map(e => ({ id: e.id, name: e.name, size: e.size || 0, mtime: new Date(e.lastModifiedDateTime || 0).getTime(), raw: e }));
          return { ok: true, files, mainName: null };
        } catch(e) { return { ok: false, msg: e.message }; }
      },
      async create(cfg, body, filename) {
        const cs = cfg.cloudSync || {};
        if (!cs.oauthToken) return { ok: false, msg: '请填写 OneDrive 访问令牌' };
        try {
          const url = this._itemUrl(cfg, filename) + ':/content';
          const r = await this._request(cs.oauthToken, { url, method: 'PUT', headers: { 'Content-Type': NC_JSON }, data: body });
          if (r.status < 200 || r.status >= 300) return { ok: false, msg: '备份失败 HTTP ' + r.status };
          return { ok: true, msg: '已备份到 OneDrive：' + filename };
        } catch(e) { return { ok: false, msg: e.message }; }
      },
      async importItem(cfg, item) {
        const cs = cfg.cloudSync || {};
        try {
          const r = await this._request(cs.oauthToken, { url: 'https://graph.microsoft.com/v1.0/me/drive/items/' + item.id + '/content', method: 'GET' });
          if (r.status < 200 || r.status >= 300) return { ok: false, msg: NC_DL_FAIL + r.status };
          return { ok: true, content: ncReadResp(r) };
        } catch(e) { return { ok: false, msg: e.message }; }
      },
      async deleteItem(cfg, item) {
        const cs = cfg.cloudSync || {};
        try {
          const r = await this._request(cs.oauthToken, { url: 'https://graph.microsoft.com/v1.0/me/drive/items/' + item.id, method: 'DELETE' });
          if (r.status < 200 || r.status >= 300 && r.status !== 204) return { ok: false, msg: '删除失败 HTTP ' + r.status };
          return { ok: true, msg: '已删除' };
        } catch(e) { return { ok: false, msg: e.message }; }
      },
      async downloadItem(cfg, item, filename) {
        const cs = cfg.cloudSync || {};
        try {
          const r = await this._request(cs.oauthToken, { url: 'https://graph.microsoft.com/v1.0/me/drive/items/' + item.id + '/content', method: 'GET', responseType: 'arraybuffer' });
          if (r.status < 200 || r.status >= 300) return { ok: false, msg: NC_DL_FAIL + r.status };
          ncCloudDownloadBlob(r.response, filename, NC_JSON);
          return { ok: true, msg: '已下载到磁盘' };
        } catch(e) { return { ok: false, msg: e.message }; }
      }
    },
    gdrive: {
      label: 'Google Drive（访问令牌）',
      fields: [
        { key: 'oauthToken', label: 'Google Drive 访问令牌', type: 'password', placeholder: 'ya29.xxxxxxxxxxxxxxxxxxxxxxxx', help: '通过 Google 授权获取，或从授权回调网址复制 access_token=' },
        { key: 'oauthFolder', label: '远程文件夹', type: 'text', placeholder: '/netclean-backups', help: '位于 Google Drive 根目录下的文件夹名称' }
      ],
            async _request(token, opts) { return ncCloudRequest(token, opts, { 'Authorization': 'Bearer ' + token }); },
      async _ensureFolder(cfg) {
        const cs = cfg.cloudSync || {};
        const name = (cs.oauthFolder || '/netclean-backups').replace(/^\//, '');

        const q = "mimeType='application/vnd.google-apps.folder' and name='" + name + "' and trashed=false";
        const r = await this._request(cs.oauthToken, { url: 'https://www.googleapis.com/drive/v3/files?q=' + encodeURIComponent(q) + '&spaces=drive', method: 'GET' });
        const data = ncSafeJsonParse(r.responseText || '{}');
        if (data.files && data.files.length) return data.files[0].id;

        const cr = await this._request(cs.oauthToken, { url: 'https://www.googleapis.com/drive/v3/files', method: 'POST', headers: { 'Content-Type': NC_JSON }, data: JSON.stringify({ name, mimeType: 'application/vnd.google-apps.folder' }) });
        const c = ncSafeJsonParse(cr.responseText || '{}');
        return c.id;
      },
      async test(cfg) {
        const cs = cfg.cloudSync || {};
        if (!cs.oauthToken) return { ok: false, msg: '请填写 Google Drive 访问令牌' };
        try {
          const r = await this._request(cs.oauthToken, { url: 'https://www.googleapis.com/drive/v3/about?fields=user', method: 'GET' });
          if (r.status === 401) return { ok: false, msg: '访问令牌无效或已过期' };
          if (r.status < 200 || r.status >= 300) return { ok: false, msg: '连接失败 HTTP ' + r.status };
          return { ok: true, msg: 'Google Drive 连接正常' };
        } catch(e) { return { ok: false, msg: e.message }; }
      },
      async list(cfg) {
        const cs = cfg.cloudSync || {};
        if (!cs.oauthToken) return { ok: false, msg: '请填写 Google Drive 访问令牌' };
        try {
          const folderId = await this._ensureFolder(cfg);
          const q = "'" + folderId + "' in parents and trashed=false";
          const r = await this._request(cs.oauthToken, { url: 'https://www.googleapis.com/drive/v3/files?q=' + encodeURIComponent(q) + '&orderBy=modifiedTime desc', method: 'GET' });
          if (r.status < 200 || r.status >= 300) return { ok: false, msg: '列出文件失败 HTTP ' + r.status };
          const data = ncSafeJsonParse(r.responseText || '{}');
          const files = (data.files || []).filter(e => !e.mimeType.includes('folder') && /^netclean-(backup|config)/i.test(e.name)).map(e => ({ id: e.id, name: e.name, size: parseInt(e.size || '0', 10), mtime: new Date(e.modifiedTime || 0).getTime(), raw: e }));
          return { ok: true, files, mainName: null };
        } catch(e) { return { ok: false, msg: e.message }; }
      },
      async create(cfg, body, filename) {
        const cs = cfg.cloudSync || {};
        if (!cs.oauthToken) return { ok: false, msg: '请填写 Google Drive 访问令牌' };
        try {
          const folderId = await this._ensureFolder(cfg);
          const metadata = JSON.stringify({ name: filename, parents: [folderId] });
          const boundary = '-------314159265358979323846';
          const data = '--' + boundary + '\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n' + metadata + '\r\n--' + boundary + '\r\nContent-Type: application/json\r\n\r\n' + body + '\r\n--' + boundary + '--';
          const r = await this._request(cs.oauthToken, {
            url: 'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart',
            method: 'POST',
            headers: { 'Content-Type': 'multipart/related; boundary="' + boundary + '"' },
            data: data
          });
          if (r.status < 200 || r.status >= 300) return { ok: false, msg: '备份失败 HTTP ' + r.status };
          return { ok: true, msg: '已备份到 Google Drive：' + filename };
        } catch(e) { return { ok: false, msg: e.message }; }
      },
      async importItem(cfg, item) {
        const cs = cfg.cloudSync || {};
        try {
          const r = await this._request(cs.oauthToken, { url: 'https://www.googleapis.com/drive/v3/files/' + item.id + '?alt=media', method: 'GET' });
          if (r.status < 200 || r.status >= 300) return { ok: false, msg: NC_DL_FAIL + r.status };
          return { ok: true, content: ncReadResp(r) };
        } catch(e) { return { ok: false, msg: e.message }; }
      },
      async deleteItem(cfg, item) {
        const cs = cfg.cloudSync || {};
        try {
          const r = await this._request(cs.oauthToken, { url: 'https://www.googleapis.com/drive/v3/files/' + item.id, method: 'DELETE' });
          if (r.status < 200 || r.status >= 300 && r.status !== 204) return { ok: false, msg: '删除失败 HTTP ' + r.status };
          return { ok: true, msg: '已删除' };
        } catch(e) { return { ok: false, msg: e.message }; }
      },
      async downloadItem(cfg, item, filename) {
        const cs = cfg.cloudSync || {};
        try {
          const r = await this._request(cs.oauthToken, { url: 'https://www.googleapis.com/drive/v3/files/' + item.id + '?alt=media', method: 'GET', responseType: 'arraybuffer' });
          if (r.status < 200 || r.status >= 300) return { ok: false, msg: NC_DL_FAIL + r.status };
          ncCloudDownloadBlob(r.response, filename, NC_JSON);
          return { ok: true, msg: '已下载到磁盘' };
        } catch(e) { return { ok: false, msg: e.message }; }
      }
    },
    yandex: {
      label: 'Yandex.Disk（访问令牌）',
      fields: [
        { key: 'oauthToken', label: 'Yandex 访问令牌', type: 'password', placeholder: 'y0_Agxxxxxxxxxxxxxxxxxxxxxx', help: '在 https://oauth.yandex.com/ 创建应用并获取令牌，或从授权回调网址复制 access_token=' },
        { key: 'oauthFolder', label: '远程文件夹', type: 'text', placeholder: '/netclean-backups', help: '位于 Yandex.Disk 根目录下的文件夹路径' }
      ],
      _base: 'https://cloud-api.yandex.net/v1/disk/resources',
      _path(cfg, filename) {
        const folder = (cfg.cloudSync || {}).oauthFolder || '/netclean-backups';
        return folder + '/' + filename;
      },
            async _request(token, opts) { return ncCloudRequest(token, opts, { 'Authorization': 'OAuth ' + token, 'Accept': NC_JSON }); },
      async test(cfg) {
        const cs = cfg.cloudSync || {};
        if (!cs.oauthToken) return { ok: false, msg: '请填写 Yandex 访问令牌' };
        try {
          const r = await this._request(cs.oauthToken, { url: this._base + '?path=disk%3A%2F', method: 'GET' });
          if (r.status === 401) return { ok: false, msg: '访问令牌无效或已过期' };
          if (r.status < 200 || r.status >= 300) return { ok: false, msg: '连接失败 HTTP ' + r.status };
          return { ok: true, msg: 'Yandex.Disk 连接正常' };
        } catch(e) { return { ok: false, msg: e.message }; }
      },
      async list(cfg) {
        const cs = cfg.cloudSync || {};
        if (!cs.oauthToken) return { ok: false, msg: '请填写 Yandex 访问令牌' };
        const path = (cs.oauthFolder || '/netclean-backups').replace(/^\//, '');
        try {
          const r = await this._request(cs.oauthToken, { url: this._base + '?path=' + encodeURIComponent(path) + '&limit=100', method: 'GET' });
          if (r.status < 200 || r.status >= 300) return { ok: false, msg: '列出文件失败 HTTP ' + r.status };
          const data = ncSafeJsonParse(r.responseText || '{}');
          const items = (data._embedded && data._embedded.items) || [];
          const files = items.filter(e => e.type === 'file' && /^netclean-(backup|config)/i.test(e.name)).map(e => ({ id: e.path, name: e.name, size: e.size || 0, mtime: new Date(e.modified || 0).getTime(), raw: e }));
          return { ok: true, files, mainName: null };
        } catch(e) { return { ok: false, msg: e.message }; }
      },
      async create(cfg, body, filename) {
        const cs = cfg.cloudSync || {};
        if (!cs.oauthToken) return { ok: false, msg: '请填写 Yandex 访问令牌' };
        try {
          const uploadReq = await this._request(cs.oauthToken, { url: this._base + '/upload?path=' + encodeURIComponent(this._path(cfg, filename).replace(/^\//, '')) + '&overwrite=true', method: 'GET' });
          const uploadData = JSON.parse(uploadReq.responseText || '{}');
          if (!uploadData.href) return { ok: false, msg: '未获取到上传地址：' + (uploadData.error || uploadReq.status) };
          const put = await this._request(cs.oauthToken, { url: uploadData.href, method: 'PUT', data: body });
          if (put.status < 200 || put.status >= 300) return { ok: false, msg: '备份失败 HTTP ' + put.status };
          return { ok: true, msg: '已备份到 Yandex.Disk：' + filename };
        } catch(e) { return { ok: false, msg: e.message }; }
      },
      async importItem(cfg, item) {
        const cs = cfg.cloudSync || {};
        try {
          const downloadReq = await this._request(cs.oauthToken, { url: this._base + '/download?path=' + encodeURIComponent(item.raw.path.replace(/^\//, '')), method: 'GET' });
          const d = JSON.parse(downloadReq.responseText || '{}');
          if (!d.href) return { ok: false, msg: '未获取到下载地址：' + (d.error || downloadReq.status) };
          const r = await this._request(cs.oauthToken, { url: d.href, method: 'GET' });
          if (r.status < 200 || r.status >= 300) return { ok: false, msg: NC_DL_FAIL + r.status };
          return { ok: true, content: ncReadResp(r) };
        } catch(e) { return { ok: false, msg: e.message }; }
      },
      async deleteItem(cfg, item) {
        const cs = cfg.cloudSync || {};
        try {
          const r = await this._request(cs.oauthToken, { url: this._base + '?path=' + encodeURIComponent(item.raw.path.replace(/^\//, '')) + '&permanently=true', method: 'DELETE' });
          if (r.status < 200 || r.status >= 300 && r.status !== 204 && r.status !== 202) return { ok: false, msg: '删除失败 HTTP ' + r.status };
          return { ok: true, msg: '已删除' };
        } catch(e) { return { ok: false, msg: e.message }; }
      },
      async downloadItem(cfg, item, filename) {
        const cs = cfg.cloudSync || {};
        try {
          const downloadReq = await this._request(cs.oauthToken, { url: this._base + '/download?path=' + encodeURIComponent(item.raw.path.replace(/^\//, '')), method: 'GET' });
          const d = JSON.parse(downloadReq.responseText || '{}');
          if (!d.href) return { ok: false, msg: '未获取到下载地址：' + (d.error || downloadReq.status) };
          const r = await this._request(cs.oauthToken, { url: d.href, method: 'GET', responseType: 'arraybuffer' });
          if (r.status < 200 || r.status >= 300) return { ok: false, msg: NC_DL_FAIL + r.status };
          ncCloudDownloadBlob(r.response, filename, NC_JSON);
          return { ok: true, msg: '已下载到磁盘' };
        } catch(e) { return { ok: false, msg: e.message }; }
      }
    }
  };
  function getCloudProvider(type) { return CLOUD_PROVIDERS[type] || CLOUD_PROVIDERS.webdav; }

  async function cloudBackupList() {
    const cfg = getConfig();
    const p = getCloudProvider((cfg.cloudSync || {}).type);
    return p.list(cfg);
  }
  async function cloudBackupCreate() {
    const cfg = getConfig();
    const cs = cfg.cloudSync || {};
    const p = getCloudProvider(cs.type);
    const exportCfg = JSON.parse(JSON.stringify(cfg));
    if (exportCfg.cloudSync) exportCfg.cloudSync.password = '';
    let body = JSON.stringify(exportCfg, null, 2);
    if ((cs.type === 'webdav') && cs.protect && cs.password) {
      try { body = await ncEncryptConfig(body, cs.password); }
      catch (e) { return { ok: false, msg: '加密失败：' + ((e && e.message) || e) }; }
    }
    const d = new Date();
    const pad = n => String(n).padStart(2, '0');
    const stamp = d.getFullYear() + pad(d.getMonth()+1) + pad(d.getDate()) + '-' + pad(d.getHours()) + pad(d.getMinutes()) + pad(d.getSeconds());
    const filename = 'netclean-backup-' + stamp + '.json';
    return p.create(cfg, body, filename);
  }
  async function cloudBackupImport(item) {
    const cfg = getConfig();
    const cs = cfg.cloudSync || {};
    const p = getCloudProvider(cs.type);
    try {
      const r = await p.importItem(cfg, item);
      if (!r.ok) return r;
      let body = r.content;
      if (body.slice(0, 5) === 'enc2:' || body.slice(0, 4) === 'enc:') {
        if (!cs.password) return { ok: false, msg: '该备份是加密格式，但本机未填写同步密码' };
        try { body = await ncDecryptConfig(body, cs.password); }
        catch (de) { return { ok: false, msg: '解密失败：' + ((de && de.message) || de) }; }
      }
      let cloudCfg;
      try { cloudCfg = JSON.parse(body); }
      catch(pe) { return { ok: false, msg: '解析失败：' + (cs.password ? '解密后不是合法 JSON，通常是同步密码与备份时不一致' : '内容不是合法 JSON') }; }
      if (!cloudCfg || typeof cloudCfg !== 'object') return { ok: false, msg: '配置格式异常' };
      const localCfg = getConfig();
      const localSync = JSON.parse(JSON.stringify(localCfg.cloudSync || {}));
      const downed = Object.assign({}, cloudCfg, { cloudSync: Object.assign({}, localSync, cloudCfg.cloudSync || {}, { password: localSync.password }) });
      const merged = ncParseImported(downed).cfg;
      if (!cloudCfg.ui && localCfg.ui) merged.ui = JSON.parse(JSON.stringify(localCfg.ui));
      merged.cloudSync.lastSync = Date.now();
      merged.modifiedAt = cloudCfg.modifiedAt || Date.now();
      writeConfig(merged, true);
      return { ok: true, msg: '已从云备份恢复，刷新页面后生效' };
    } catch(e) { return { ok: false, msg: e.message }; }
  }
  async function cloudBackupDelete(item) { return getCloudProvider((getConfig().cloudSync || {}).type).deleteItem(getConfig(), item); }
  async function cloudBackupDownload(item, filename) { return getCloudProvider((getConfig().cloudSync || {}).type).downloadItem(getConfig(), item, filename); }

  let _cloudSyncTimer = null;
  function scheduleCloudSyncUp() {
    const cs = getConfig().cloudSync || {};
    if (!cs.enabled) return;
    clearTimeout(_cloudSyncTimer);

    _cloudSyncTimer = setTimeout(async () => {
      try { await cloudSyncUp(true); } catch (e) { _handleCloudSyncFailure('up', (e && e.message) || e, false); }
    }, 3000);
  }

  setTimeout(async () => {
    const cs = getConfig().cloudSync || {};
    if (!cs.enabled) return;
    try { await cloudSyncDown(false); } catch (e) { _handleCloudSyncFailure('down', (e && e.message) || e, false); }
  }, 8000);
  function cfgPingbiurl() { return getConfig().pingbiurl || []; }

  function cfgSiteScopeList() { var l = getConfig().siteScopeList; return Array.isArray(l) ? l : []; }

  function ncSiteScopeMode() {
    var m = getScriptCfg().siteScopeMode;
    return (m === 'only' || m === 'except') ? m : 'all';
  }

  function ncSiteScopeHit() {
    var list = cfgSiteScopeList();
    if (!list.length) return '';
    var h = String(HOST || (location && location.hostname) || '').toLowerCase();
    if (!h) return '';
    for (var i = 0; i < list.length; i++) {
      var e = String(list[i] == null ? '' : list[i]).trim().toLowerCase();
      if (e && h.indexOf(e) !== -1) return String(list[i]);
    }
    return '';
  }
  function cfgPingbikw() { return getConfig().pingbikw || []; }

  function _kwHit(text) { const kws = cfgPingbikw(); for (let i = 0; i < kws.length; i++) if (text && String(text).includes(kws[i])) return true; return false; }
  function _urlHit(url) { if (!url) return false; const bls = cfgPingbiurl(); for (let i = 0; i < bls.length; i++) if (String(url).includes(bls[i])) return true; return false; }

  function ncReadResp(r) {
    return String(r.responseText == null ? (r.response == null ? '' : r.response) : r.responseText);
  }

  function ncSafeJsonParse(text, fallback) {
    try {
      return JSON.parse(text);
    } catch (e) {
      if (arguments.length >= 2) { try { dbg('[NetClean] JSON 解析失败，已回退默认值', e && e.message || e); } catch (_) {} return fallback; }
      throw new Error('服务器返回内容不是合法 JSON（可能被网关拦截或授权已失效）');
    }
  }

  function ncHideEl(el) {
    if (!el || !el.style || typeof el.style.setProperty !== 'function') return;

    try {
      if (el.style.display === 'none' && typeof el.style.getPropertyPriority === 'function' && el.style.getPropertyPriority('display') === 'important') return;
    } catch (e) {}
    try { el.style.setProperty('display', 'none', 'important'); } catch (e) {}
  }

  const NC_ERR_LOG = [];
  const NC_CSDN_DIAG = { runs: 0, ads: 0, iframes: 0, overlays: 0, clean: 0, lastAt: 0 };
  const NC_PASSIVE_DIAG = { runs: 0, imgs: 0, fixed: 0, iframes: 0, skipped: 0, lastAt: 0 };

  const NC_SKIP_PARTS = (function () {
    try {
      const m = String(location.hash || '').match(/nc_skip=([^&]+)/);
      return m ? decodeURIComponent(m[1]).split(',').map(function (s) { return s.trim(); }).filter(Boolean) : [];
    } catch (e) { return []; }
  })();
  function ncSkip(part) { return NC_SKIP_PARTS.indexOf(part) >= 0; }

  const NC_FEEDBACK = {
    gitee: 'https://gitee.com/bigoceana/NetClean/issues/new',
    form: 'https://wj.qq.com/s2/28353691/cmee/',
    github: 'https://github.com/bigoceans/NetClean/issues/new',
    greasyfork: 'https://greasyfork.org/scripts/594888/feedback'
  };

  function ncErrPush(kind, msg, src, line, stack) {
    try {
      NC_ERR_LOG.push({
        t: Date.now(),
        kind: String(kind || ''),
        msg: String(msg == null ? '' : msg).slice(0, 600),
        src: String(src || '').slice(0, 300),
        line: line || 0,
        stack: String(stack || '').slice(0, 1500)
      });
      if (NC_ERR_LOG.length > 50) NC_ERR_LOG.shift();
    } catch (e) {}
  }

  try {
    window.addEventListener('error', function (e) {
      if (e && e.target && e.target !== window) return;
      ncErrPush('error', e && e.message, e && e.filename, e && e.lineno, e && e.error && e.error.stack);
    }, true);
    window.addEventListener('unhandledrejection', function (e) {
      const r = e && e.reason;
      ncErrPush('rejection', r && (r.message || r), '', 0, r && r.stack);
    });

    function ncErrArgs(args) {
      try {
        const parts = [];
        const n = Math.min(args.length, 3);
        for (let i = 0; i < n; i++) {
          let v = args[i], s;
          try { s = typeof v === 'string' ? v : (v && v.message) ? v.message : String(v); }
          catch (e) { s = '[unserializable]'; }
          parts.push(String(s).slice(0, 300));
        }
        return parts.join(' ');
      } catch (e) { return ''; }
    }
    const _ncCE = console.error, _ncCW = console.warn;
    console.error = function () { try { ncErrPush('console.error', ncErrArgs(arguments)); } catch (e) {} return _ncCE.apply(console, arguments); };
    console.warn = function () { try { ncErrPush('console.warn', ncErrArgs(arguments)); } catch (e) {} return _ncCW.apply(console, arguments); };
  } catch (e) {}

  function ncSafeCfgSnapshot(cfg) {
    const out = {};
    const b = (cfg && cfg.baidu) || {};
    Object.keys(b).forEach(function (k) {
      const v = b[k];
      if (v && typeof v === 'object') return;

      if (/pass|token|key|secret|pwd|credential|preciseid|yunmadev|^captchaapi/i.test(k)) {
        out[k] = v ? '***' : '';
        return;
      }
      if (typeof v === 'string' && v.length > 120) { out[k] = v.slice(0, 120) + '…'; return; }
      out[k] = v;
    });
    const tr = (cfg && cfg.selSearchTrans) || {};
    out.selSearchTrans = {
      engine: tr.engine, auto: tr.auto, target: tr.target,
      deeplKey: tr.deeplKey ? '***' : '', baiduId: tr.baiduId ? '***' : '', baiduKey: tr.baiduKey ? '***' : '',
      customKey: tr.customKey ? '***' : '',

      customUrl: tr.customUrl ? '***' : '',
      proxyUrl: tr.proxyUrl ? '***' : ''
    };
    const cs = (cfg && cfg.cloudSync) || {};
    out.cloudSync = {
      enabled: cs.enabled, type: cs.type,
      server: cs.server ? '***' : '',
      path: cs.path,
      username: cs.username ? '***' : '', password: cs.password ? '***' : '',
      gistToken: cs.gistToken ? '***' : '', oauthToken: cs.oauthToken ? '***' : ''
    };
    ['pingbiurl', 'pingbikw', 'scriptBlacklist', 'siteScopeList', 'captchaWhitelist', 'captchaBlacklist'].forEach(function (k) {
      if (Array.isArray(cfg && cfg[k])) out[k + 'Count'] = cfg[k].length;
    });
    return out;
  }

  function ncBuildDiagnostics(opts) {
    opts = opts || {};
    let cfg = {};
    try { cfg = getConfig() || {}; } catch (e) {}

    if (opts.compact) {
      const ua = navigator.userAgent;
      const browser = /Edg\//.test(ua) ? 'Edge' : (/Firefox\//.test(ua) ? 'Firefox' : (/Chrome\//.test(ua) ? 'Chrome' : (/Safari\//.test(ua) ? 'Safari' : 'Other')));
      const os = /Windows/.test(ua) ? 'Windows' : (/Mac OS X/.test(ua) ? 'macOS' : (/Android/.test(ua) ? 'Android' : (/iPhone|iPad/.test(ua) ? 'iOS' : 'Other')));
      const b = (cfg && cfg.baidu) || {};
      const sw = ['csdnAd', 'csdnExpand', 'csdnClean', 'selectionSearch', 'darkMode', 'baidueye', 'videoSpeed']
        .map(function (k) { return k + '=' + (b[k] ? 1 : 0); }).join(' ');
      const app = document.querySelector('#app');
      const errs = NC_ERR_LOG.slice(-5).map(function (r) {
        return '[' + r.kind + '] ' + String(r.msg || '').slice(0, 120)
          + (r.src ? ' (' + String(r.src).split('/').pop() + ':' + r.line + ')' : '');
      });
      const C = [];
      C.push('NetClean 诊断（精简）');
      C.push('版本: v' + VERSION);
      C.push('页面: ' + location.hostname + location.pathname);
      C.push('UA: ' + browser + ' / ' + os);
      C.push('开关: ' + sw);
      C.push('CSDN: ' + JSON.stringify(NC_CSDN_DIAG));
      C.push('被动: ' + JSON.stringify(NC_PASSIVE_DIAG));
      C.push('页面: bodyText=' + (document.body ? (document.body.innerText || '').length : -1)
        + ' scrollH=' + ((document.documentElement && document.documentElement.scrollHeight) || -1)
        + ' app=' + (app ? app.children.length + '/' + ((app.innerText || '').length) : '无'));
      const _cv = document.querySelector('#content_views');
      C.push('正文: ' + (_cv ? ('#content_views display=' + getComputedStyle(_cv).display + ' text=' + ((_cv.innerText || '').length)) : '无 #content_views'));
      C.push('错误: ' + (errs.length ? errs.join(' | ') : '无'));
      return C.join('\n').slice(0, 1200);
    }
    const pageUrl = opts.fullUrl ? location.href : (location.origin + location.pathname);
    const L = [];
    L.push('# NetClean 问题反馈');
    L.push('');
    L.push('## 1. 现象描述');
    L.push(opts.desc ? String(opts.desc).trim() : '（请补充：哪个页面、点了什么、期望 vs 实际）');
    L.push('');
    L.push('## 2. 环境');
    L.push('- 版本: v' + VERSION);
    L.push('- 页面: ' + pageUrl);
    L.push('- UA: ' + navigator.userAgent);
    L.push('- 平台/语言: ' + (navigator.platform || '-') + ' / ' + (navigator.language || '-'));
    L.push('- 屏幕: ' + (screen.width || 0) + 'x' + (screen.height || 0) + ' @' + (window.devicePixelRatio || 1) + 'x');
    L.push('- 视口: ' + (window.innerWidth || 0) + 'x' + (window.innerHeight || 0));
    L.push('- iframe: ' + (window.top !== window.self));
    L.push('- 站点: ' + location.hostname);
    L.push('');
    if (opts.includeCfg !== false) {
      L.push('## 3. 开关快照（敏感项已脱敏）');
      L.push('```json');
      try { L.push(JSON.stringify(ncSafeCfgSnapshot(cfg), null, 2)); } catch (e) { L.push('{}'); }
      L.push('```');
      L.push('');
    }
    L.push('## 4. 页面体检');
    L.push('- title: ' + (document.title || '-'));
    L.push('- bodyText: ' + (document.body ? (document.body.innerText || '').length : -1));
    L.push('- scrollHeight: ' + ((document.documentElement && document.documentElement.scrollHeight) || -1));
    const app = document.querySelector('#app');
    L.push('- #app: ' + (app ? ('children=' + app.children.length + ', text=' + ((app.innerText || '').length)) : '不存在'));

    const _cv = document.querySelector('#content_views');
    const _blog = document.querySelector('.blog-content-box');
    L.push('- 正文容器: ' + (_cv ? ('#content_views display=' + getComputedStyle(_cv).display + ' text=' + ((_cv.innerText || '').length)) : '不存在')
      + ' / ' + (_blog ? ('.blog-content-box display=' + getComputedStyle(_blog).display + ' text=' + ((_blog.innerText || '').length)) : '不存在'));
    L.push('- CSDN 诊断: ' + JSON.stringify(NC_CSDN_DIAG));
    L.push('- 被动去广告: ' + JSON.stringify(NC_PASSIVE_DIAG));
    L.push('- 关键选择器: ' + JSON.stringify({
      templateBox: document.querySelectorAll('.template-box').length,
      adFullWidth: document.querySelectorAll('.ad_fullWidth').length,
      swiper: document.querySelectorAll('#kp_box_www_swiper').length,
      kunpeng: document.querySelectorAll('iframe[src*="kunpeng-sc.csdn"]').length
    }));
    L.push('');
    if (opts.includeErr !== false) {
      L.push('## 5. 最近错误（最多 50 条）');
      if (!NC_ERR_LOG.length) L.push('（无）');
      NC_ERR_LOG.slice(-50).forEach(function (r, i) {
        L.push('### ' + (i + 1) + '. ' + r.kind + ' @ ' + new Date(r.t).toISOString());
        L.push('- msg: ' + r.msg);
        if (r.src) L.push('- src: ' + r.src + ':' + r.line);
        if (r.stack) L.push('```\n' + r.stack + '\n```');
      });
      L.push('');
    }
    L.push('## 6. 截图');
    L.push('（脚本无法读取你的屏幕；请按 Win+Shift+S / Cmd+Shift+4 截图后作为附件上传）');
    L.push('');
    L.push('## 7. 隐私说明');
    L.push('本报告由脚本在本机生成，未自动上传；密码 / Token / 密钥 / 验证码 API / 云同步地址 / 名单内容已脱敏。');
    return L.join('\n');
  }

  function ncBuildFormUrl() {
    const base = NC_FEEDBACK.form;
    if (!base) return '';
    const ua = navigator.userAgent;
    const browser = /Edg\//.test(ua) ? 'A1' : (/Firefox\//.test(ua) ? 'A2' : (/Safari\//.test(ua) && !/Chrome\//.test(ua) ? 'A3' : 'A4'));
    let mgr = 'A4';
    try {
      const h = String((typeof GM_info !== 'undefined' && GM_info.scriptHandler) || '');
      if (/Tampermonkey/i.test(h)) mgr = 'A1';
      else if (/Violentmonkey/i.test(h)) mgr = 'A2';
      else if (/Greasemonkey/i.test(h)) mgr = 'A3';
    } catch (e) {}
    let cfg = {};
    try { cfg = getConfig() || {}; } catch (e) {}
    const b = (cfg && cfg.baidu) || {};
    const sw = [];
    if (b.csdnAd) sw.push('A1');
    if (b.csdnExpand) sw.push('A2');
    if (b.csdnClean) sw.push('A3');
    if (b.selectionSearch) sw.push('A4');
    if (b.darkMode) sw.push('A5');
    if (b.baidueye) sw.push('A6');
    if (b.videoSpeed && Number(b.videoSpeed) !== 1) sw.push('A7');
    const params = [];
    if (sw.length) params.push('Q8=' + sw.join(','));
    params.push('Q4=' + encodeURIComponent(location.hostname + location.pathname));
    params.push('Q5=' + browser);
    params.push('Q6=' + mgr);
    params.push('Q7=' + encodeURIComponent('v' + VERSION));
    const compact = ncBuildDiagnostics({ compact: true });
    if (compact.length <= 1200) {
      const enc = encodeURIComponent(compact);
      if (enc.length <= 1600) params.push('Q9=' + enc);
    }
    return base + (base.indexOf('?') >= 0 ? '&' : '?') + params.join('&');
  }

  function ncCopyText(text) {
    try {
      if (typeof GM_setClipboard === 'function') { GM_setClipboard(String(text), 'text'); return true; }
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(String(text)); return true; }
      const ta = document.createElement('textarea');
      ta.value = String(text); ta.style.cssText = 'position:fixed;left:-9999px;top:0';
      document.body.appendChild(ta); ta.focus(); ta.select();
      if (document.execCommand) document.execCommand('copy');
      ta.remove();
      return true;
    } catch (e) { return false; }
  }

  function ncOpenFeedback(channel, desc) {
    if (channel === 'gitee') {
      const r = ncBuildDiagnostics({ desc: desc || '（未填写描述）', fullUrl: false, includeCfg: true, includeErr: true });
      ncCopyText(r);
      if (NC_FEEDBACK.gitee) { try { window.open(NC_FEEDBACK.gitee, '_blank', 'noopener'); } catch (e) {} }
      return r;
    }
    const r = ncBuildDiagnostics({ compact: true });
    ncCopyText(r);
    const u = ncBuildFormUrl();
    if (u) { try { window.open(u, '_blank', 'noopener'); } catch (e) {} }
    return r;
  }

  function ncCopyDiagnostics() {
    const r = ncBuildDiagnostics({ desc: '（通过油猴菜单复制，未填写描述）', fullUrl: false, includeCfg: true, includeErr: true });
    try {
      if (typeof GM_setClipboard === 'function') GM_setClipboard(r, 'text');
      else if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(r);
    } catch (e) {}
    try {
      if (typeof zkToast === 'function') zkToast('诊断报告已复制，请粘贴到反馈渠道', { type: 'ok', dur: 2600 });
      else alert('诊断报告已复制到剪贴板，请粘贴到反馈渠道。');
    } catch (e) {}
  }

  function ncWireFeedback(root) {
    if (!root) return;
    const q = (s) => root.querySelector(s);
    const input = q('#zk-fb-input'), out = q('#zk-fb-out');
    if (!input || !out) return;
    const optUrl = q('#zk-fb-opt-url'), optCfg = q('#zk-fb-opt-cfg'), optErr = q('#zk-fb-opt-err');
    function gen() {
      out.value = ncBuildDiagnostics({
        desc: input.value,
        fullUrl: !!(optUrl && optUrl.checked),
        includeCfg: !(optCfg && !optCfg.checked),
        includeErr: !(optErr && !optErr.checked)
      });
      try { out.focus(); out.select(); } catch (e) {}
    }
    const bGen = q('#zk-fb-gen'); if (bGen) bGen.onclick = gen;
    const bCopy = q('#zk-fb-copy');
    if (bCopy) bCopy.onclick = function () {
      if (!out.value) gen();
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(out.value);
        else if (typeof GM_setClipboard === 'function') GM_setClipboard(out.value, 'text');
        else { out.focus(); out.select(); if (document.execCommand) document.execCommand('copy'); }
      } catch (e) {}
      try { if (typeof zkToast === 'function') zkToast('报告已复制', { type: 'ok', dur: 1600 }); } catch (e) {}
    };
    const bDl = q('#zk-fb-dl');
    if (bDl) bDl.onclick = function () {
      if (!out.value) gen();
      try {
        const blob = new Blob([out.value], { type: 'text/plain;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'netclean-feedback-' + Date.now() + '.txt';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { try { URL.revokeObjectURL(a.href); } catch (e) {} }, 1000);
      } catch (e) {}
    };
    function openExt(u, name) {
      if (!u) { try { if (typeof zkToast === 'function') zkToast(name + ' 尚未配置，请先用「复制」把报告发到任意渠道', { type: 'warn', dur: 2800 }); } catch (e) {} return; }
      try { window.open(u, '_blank', 'noopener'); } catch (e) {}
    }
    const bG = q('#zk-fb-gitee');
    if (bG) bG.onclick = function () {
      ncOpenFeedback('gitee', input.value);
      try { if (typeof zkToast === 'function') zkToast('完整报告已复制；到 Gitee 新建 Issue 里 Ctrl+V 粘贴（截图也可直接粘贴）', { type: 'ok', dur: 3200 }); } catch (e) {}
    };
    const bF = q('#zk-fb-form');
    if (bF) bF.onclick = function () {
      ncOpenFeedback('form', input.value);
      try { if (typeof zkToast === 'function') zkToast('精简报告已复制；问卷里粘贴到「诊断报告」，截图上传到「截图」题', { type: 'ok', dur: 3200 }); } catch (e) {}
    };
    const bGh = q('#zk-fb-github'); if (bGh) bGh.onclick = function () { openExt(NC_FEEDBACK.github, 'GitHub Issues'); };

    const shot = q('#zk-fb-shot'), img = q('#zk-fb-shot-img');
    let shotUrl = '';
    function showShot(file) {
      if (!file || !/^image\//.test(file.type || '')) return;
      try { if (shotUrl) URL.revokeObjectURL(shotUrl); shotUrl = URL.createObjectURL(file); } catch (e) { return; }
      if (img) { img.src = shotUrl; img.style.display = 'block'; }
      const s1 = q('#zk-fb-shot-save'), s2 = q('#zk-fb-shot-clear');
      if (s1) { s1.style.display = ''; s1.onclick = function () { const a = document.createElement('a'); a.href = shotUrl; a.download = 'netclean-screenshot-' + Date.now() + '.png'; document.body.appendChild(a); a.click(); a.remove(); }; }
      if (s2) { s2.style.display = ''; s2.onclick = function () { if (img) { img.src = ''; img.style.display = 'none'; } if (s1) s1.style.display = 'none'; s2.style.display = 'none'; try { if (shotUrl) URL.revokeObjectURL(shotUrl); } catch (e) {} shotUrl = ''; }; }
    }
    if (shot) {
      shot.addEventListener('paste', function (e) {
        const items = (e.clipboardData && e.clipboardData.items) || [];
        for (let i = 0; i < items.length; i++) {
          if (items[i].kind === 'file') { const f = items[i].getAsFile(); if (f) { showShot(f); e.preventDefault(); return; } }
        }
      });
      shot.addEventListener('click', function () { try { shot.focus(); } catch (e) {} });
      const fi = document.createElement('input'); fi.type = 'file'; fi.accept = 'image/*'; fi.style.display = 'none';
      fi.addEventListener('change', function () { if (fi.files && fi.files[0]) showShot(fi.files[0]); });
      shot.appendChild(fi);
      shot.addEventListener('dblclick', function () { try { fi.click(); } catch (e) {} });
    }
  }

  function ncClampBarX(centerX, barW, viewportW, margin) {
    const m = (margin == null ? 8 : margin);
    const vw = viewportW > 0 ? viewportW : 0;
    if (!(barW > 0) || !vw) return centerX;
    const half = barW / 2;
    const minCx = half + m;
    const maxCx = vw - half - m;
    if (maxCx < minCx) return vw / 2;
    return Math.max(minCx, Math.min(maxCx, centerX));
  }

  const CONFIG_SCHEMA_VERSION = 2;

  const MIGRATIONS = [];

  MIGRATIONS.push({
    from: 1, to: 2,
    fn: function (cfg) {
      const flip = function (o) {
        if (o && typeof o === 'object' && typeof o.opacity === 'number' && isFinite(o.opacity)) {
          o.opacity = Math.max(0, Math.min(1, 1 - o.opacity));
        }
      };
      try { flip(cfg.selSearchTheme); flip(cfg.selSearchTransLook); } catch (e) {}
      return cfg;
    }
  });
  function ncRunMigrations(cfg) {
    if (!cfg || typeof cfg !== 'object') return cfg;

    let v = (typeof cfg.configVersion === 'number') ? cfg.configVersion : 1;
    let ran = 0;
    for (let i = 0; i < MIGRATIONS.length; i++) {
      const m = MIGRATIONS[i];
      if (m.from !== v) continue;
      try { cfg = m.fn(cfg) || cfg; v = m.to; cfg.configVersion = v; ran++; } catch (e) { break; }
    }

    if (v < CONFIG_SCHEMA_VERSION) { v = CONFIG_SCHEMA_VERSION; ran++; }
    cfg.configVersion = v;
    if (ran) { try { setConfig(cfg); } catch (e) {} }
    return cfg;
  }

  const NC_EXPORT_APP = 'NetClean';

  function ncStableStringify(v) {
    if (v === null || typeof v !== 'object') return JSON.stringify(v);
    if (Array.isArray(v)) return '[' + v.map(function (x) { var s = ncStableStringify(x); return s === undefined ? 'null' : s; }).join(',') + ']';
    var keys = Object.keys(v).sort();
    var parts = [];
    for (var i = 0; i < keys.length; i++) {
      var s = ncStableStringify(v[keys[i]]);
      if (s !== undefined) parts.push(JSON.stringify(keys[i]) + ':' + s);
    }
    return '{' + parts.join(',') + '}';
  }
  function ncPayloadChecksum(str) {
    var h = 0x811c9dc5;
    str = String(str == null ? '' : str);
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return ('0000000' + h.toString(16)).slice(-8);
  }

  function ncBuildExportPayload(cfg) {
    const body = {};
    Object.keys(cfg || {}).sort().forEach(function (k) { body[k] = cfg[k]; });
    const out = { _nc: { app: NC_EXPORT_APP, schema: CONFIG_SCHEMA_VERSION, version: VERSION, exportedAt: Date.now(), check: ncPayloadChecksum(ncStableStringify(body)) } };
    Object.keys(body).forEach(function (k) { out[k] = body[k]; });
    return out;
  }

  function ncParseImported(raw) {
    const warnings = [];
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new Error('文件内容不是 JSON 对象');
    let meta = null;
    const body = {};
    Object.keys(raw).forEach(function (k) {
      if (k === '_nc') { if (raw._nc && typeof raw._nc === 'object') meta = raw._nc; return; }
      body[k] = raw[k];
    });
    if (!body.baidu || typeof body.baidu !== 'object') {
      throw new Error('缺少 baidu 配置段，可能不是 NetClean 的配置文件');
    }
    const fromSchema = (meta && typeof meta.schema === 'number') ? meta.schema : 1;
    if (meta && meta.app && meta.app !== NC_EXPORT_APP) {
      warnings.push('文件来自「' + String(meta.app).slice(0, 24) + '」，仍按 NetClean 格式尝试导入');
    }

    if (meta && typeof meta.check === 'string') {
      if (ncPayloadChecksum(ncStableStringify(body)) !== meta.check) {
        warnings.push('文件完整性校验失败（校验和不一致）：文件可能在传输/保存中损坏或被改动过，导入后请核对关键开关');
      }
    }
    if (fromSchema > CONFIG_SCHEMA_VERSION) {
      warnings.push('配置来自更新版本（schema ' + fromSchema + '，当前支持 ' + CONFIG_SCHEMA_VERSION + '）：新增字段会完整保留，但本版本暂时读不到、不会生效');
    } else if (fromSchema < CONFIG_SCHEMA_VERSION) {
      warnings.push('配置来自旧版本（schema ' + fromSchema + '），已按迁移链升级到 ' + CONFIG_SCHEMA_VERSION);
    }
    const merged = ncNormalizeImportedConfig(deepMerge(JSON.parse(JSON.stringify(DEFAULT_CONFIG)), body));

    merged.configVersion = CONFIG_SCHEMA_VERSION;

    const unknownKeys = Object.keys(body).filter(function (k) { return !(k in DEFAULT_CONFIG); });
    const unknownInBaidu = (body.baidu && typeof body.baidu === 'object')
      ? Object.keys(body.baidu).filter(function (k) { return !(k in (DEFAULT_CONFIG.baidu || {})); })
      : [];
    if (unknownKeys.length || unknownInBaidu.length) {
      warnings.push('保留了 ' + (unknownKeys.length + unknownInBaidu.length) + ' 个本版本不认识的字段（不会被删除，升级后会继续生效）');
    }
    return { cfg: merged, meta: meta, warnings: warnings, unknownKeys: unknownKeys.concat(unknownInBaidu) };
  }

  if (window.__NC_DEBUG) { try { window.__ncCfgApi = { build: ncBuildExportPayload, parse: ncParseImported }; } catch (e) {} }

  (function() {
    try {
      var raw = null;
      try { raw = GM_getValue('allconfig', null); } catch (e) {}
      if (typeof raw === 'string') { try { raw = JSON.parse(raw); } catch (e) { raw = null; } }
      if (raw == null) { return; }

      var rawV = (raw && typeof raw === 'object' && typeof raw.configVersion === 'number') ? raw.configVersion : 0;
      var c0 = getConfig();
      c0.configVersion = rawV;
      ncRunMigrations(c0);

      if (c0 && c0.baidu && ('baiduAutoNext' in c0.baidu)) { delete c0.baidu.baiduAutoNext; try { setConfig(c0); } catch (e) {} }
    } catch (e) {}
  })();

  let NC_EARLY_EXIT = null;

  function ncMatchOf(listKey) {
    const arr = getConfig()[listKey] || [];
    for (let i = 0; i < arr.length; i++) { if (arr[i] && HOST.includes(arr[i])) return String(arr[i]); }
    return '';
  }
  function ncMarkEarlyExit(gate, list, title, hint) {
    const m = ncMatchOf(list);
    NC_EARLY_EXIT = { gate: gate, list: list, title: title, hint: hint || '', match: m };
    dbg('[NetClean] 启动早退：' + title + '（gate=' + gate + '，命中条目=' + (m || '—') + '，host=' + HOST + '）');
    return true;
  }
  function ncWhenDomReady(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn, { once: true });
    else fn();
  }
  function ncEl(tag, css, text) {
    const e = document.createElement(tag);
    if (css) e.style.cssText = css;
    if (text != null) e.textContent = text;
    return e;
  }
  function ncBtn(label, primary, onClick) {
    const b = ncEl('button', 'flex:1;padding:10px 12px;border-radius:10px;cursor:pointer;font-size:13px;font-weight:500;' +
      'border:1px solid ' + (primary ? '#1677ff' : '#e2e8f0') + ';background:' + (primary ? '#1677ff' : '#fff') +
      ';color:' + (primary ? '#fff' : '#475569') + ';font-family:inherit', label);
    b.type = 'button';
    b.addEventListener('click', onClick);
    return b;
  }

  function ncGateFixFor() {
    const isOnly = ncSiteScopeMode() === 'only';
    return {
      list: 'siteScopeList',
      fix: isOnly ? 'add' : 'remove',
      fixLabel: isOnly ? '把本站加入「生效范围」名单' : '把本站从「生效范围」名单移除',
      hint: isOnly
        ? '「生效范围」当前为「仅名单内生效」，而本站既不在名单内、也不是内置已知站点。'
        : '本站命中「生效范围」名单，且当前模式为「名单内不生效」。'
    };
  }

  function ncOpenRescue() {
    const info = NC_EARLY_EXIT;
    if (!info) { ncOpenStatus(); return; }
    const GATE = ncGateFixFor();
    const old = document.getElementById('nc-rescue-box'); if (old) old.remove();

    const box = ncEl('div', 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2147483647;' +
      'width:540px;max-width:94vw;background:#fff;border-radius:18px;overflow:hidden;' +
      'box-shadow:0 32px 90px rgba(15,23,42,.38),0 0 0 1px rgba(15,23,42,.06);' +
      'font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","Microsoft YaHei",sans-serif;color:#1f2937');
    box.id = 'nc-rescue-box';

    const hd = ncEl('div', 'display:flex;align-items:center;gap:10px;padding:16px 20px;background:linear-gradient(135deg,#0f172a,#1e293b);color:#fff');
    hd.appendChild(ncEl('span', 'font-size:18px', '\uD83D\uDE98'));
    hd.appendChild(ncEl('div', 'font-size:15px;font-weight:700;flex:1', '脚本在本站已暂停'));
    const close = ncEl('span', 'cursor:pointer;font-size:20px;line-height:18px;opacity:.6;padding:0 2px', '\u00D7');
    close.title = '关闭';
    close.addEventListener('click', () => box.remove());
    hd.appendChild(close);
    box.appendChild(hd);

    const dialogBody = ncEl('div', 'padding:20px');
    [['当前站点', HOST], ['暂停原因', info.title], ['命中条目', info.match || '（按规则整体排除，无精确条目）'], ['说明', info.hint || GATE.hint]]
      .forEach(function (r) {
        const line = ncEl('div', 'display:flex;gap:10px;font-size:13px;padding:7px 0;border-bottom:1px dashed #eef2f7');
        line.appendChild(ncEl('span', 'width:64px;flex:0 0 auto;color:#64748b', r[0]));
        line.appendChild(ncEl('span', 'flex:1;color:#0f172a;word-break:break-all;line-height:1.6' + (r[0] === '当前站点' ? ';font-weight:700' : ''), r[1]));
        dialogBody.appendChild(line);
      });
    dialogBody.appendChild(ncEl('div', 'font-size:12px;color:#64748b;line-height:1.8;margin-top:14px',
      '这是名单生效后的正常表现：脚本没有在本页注入任何功能。若你想在本站继续使用，请任选下面的解封方式，页面会自动刷新。'));

    const statusEl = ncEl('div', 'font-size:12px;min-height:18px;margin-top:12px;color:#16a34a', '');
    const acts = ncEl('div', 'display:flex;flex-direction:column;gap:10px;margin-top:14px');
    let handled = false;
    function done(msg) {
      if (handled) return; handled = true;
      statusEl.textContent = msg + '，正在刷新页面…';
      try { zkToast(msg + t('toast.needReload')); } catch (e) {}
      const badge = document.getElementById('nc-paused-badge'); if (badge) badge.remove();
      setTimeout(function () { try { location.reload(); } catch (e) {} }, 1100);
    }
    acts.appendChild(ncBtn(GATE.fixLabel + '（推荐）', true, function () {
      const cfg = getConfig();
      if (!Array.isArray(cfg[GATE.list])) cfg[GATE.list] = [];
      if (GATE.fix === 'remove') {
        const before = cfg[GATE.list].length;
        cfg[GATE.list] = cfg[GATE.list].filter(function (u) { return !u || HOST.indexOf(u) === -1; });
        if (cfg[GATE.list].length === before) {
          statusEl.style.color = '#f59e0b';
          statusEl.textContent = '名单中没有匹配本站的条目，请改用下面的方式。';
          return;
        }
      } else {
        if (cfg[GATE.list].indexOf(HOST) === -1) cfg[GATE.list].unshift(HOST);
      }
      setConfig(cfg); flushConfig();
      done('已解封 ' + HOST);
    }));
    acts.appendChild(ncBtn('改为「全部站点」（本站立即恢复）', false, function () {
      const cfg = getConfig();
      if (!cfg.baidu) cfg.baidu = {};
      cfg.baidu.siteScopeMode = 'all';
      setConfig(cfg); flushConfig();
      done('已把「生效范围」改回「全部站点」');
    }));
    const row2 = ncEl('div', 'display:flex;gap:10px');
    row2.appendChild(ncBtn('刷新页面', false, function () { try { location.reload(); } catch (e) {} }));
    row2.appendChild(ncBtn('关闭', false, function () { box.remove(); }));
    acts.appendChild(row2);
    dialogBody.appendChild(acts);
    dialogBody.appendChild(statusEl);
    box.appendChild(dialogBody);
    (document.body || document.documentElement).appendChild(box);
    dbg('[NetClean] 已打开启动早退急救面板：' + info.gate);
  }

  function ncOpenStatus() {
    const old = document.getElementById('nc-rescue-box'); if (old) old.remove();
    const cfg = getConfig(), scriptCfg = cfg.baidu || {};
    const box = ncEl('div', 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2147483647;' +
      'width:520px;max-width:94vw;background:#fff;border-radius:18px;overflow:hidden;' +
      'box-shadow:0 32px 90px rgba(15,23,42,.38),0 0 0 1px rgba(15,23,42,.06);' +
      'font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","Microsoft YaHei",sans-serif;color:#1f2937');
    box.id = 'nc-rescue-box';
    const hd = ncEl('div', 'display:flex;align-items:center;gap:10px;padding:16px 20px;background:linear-gradient(135deg,#0f172a,#1e293b);color:#fff');
    hd.appendChild(ncEl('span', 'font-size:18px', '\u2705'));
    hd.appendChild(ncEl('div', 'font-size:15px;font-weight:700;flex:1', '脚本在本站正常运行'));
    hd.appendChild(ncEl('span', 'font-size:11px;background:rgba(22,119,255,.22);border:1px solid rgba(125,211,252,.25);padding:3px 10px;border-radius:12px;color:#7dd3fc', 'v' + VERSION));
    const close = ncEl('span', 'cursor:pointer;font-size:20px;line-height:18px;opacity:.6;padding:0 2px;margin-left:4px', '\u00D7');
    close.addEventListener('click', () => box.remove());
    hd.appendChild(close);
    box.appendChild(hd);

    const body = ncEl('div', 'padding:20px');
    [['当前站点', HOST],
     ['站点级生效范围', (function () {
        const mode = ncSiteScopeMode();
        const n = (cfg.siteScopeList || []).length;
        if (mode === 'all') return '全部站点' + (n ? ('（名单内有 ' + n + ' 条，当前模式不使用）') : '');
        return (mode === 'only' ? '仅名单内生效' : '名单内不生效') + ' · 名单 ' + n + ' 条 · 本站' + (ncSiteScopeHit() ? '命中名单' : '未命中名单');
      })()]
    ].forEach(function (r) {
      const line = ncEl('div', 'display:flex;gap:10px;font-size:13px;padding:7px 0;border-bottom:1px dashed #eef2f7');
      line.appendChild(ncEl('span', 'width:120px;flex:0 0 auto;color:#64748b', r[0]));
      line.appendChild(ncEl('span', 'flex:1;color:#0f172a;line-height:1.6;word-break:break-all', r[1]));
      body.appendChild(line);
    });
    const acts = ncEl('div', 'display:flex;gap:10px;margin-top:16px');
    acts.appendChild(ncBtn('打开完整控制面板', true, function () { box.remove(); try { openSettings(); } catch (e) { console.error('[NetClean]', e); } }));
    acts.appendChild(ncBtn('关闭', false, function () { box.remove(); }));
    body.appendChild(acts);
    box.appendChild(body);
    (document.body || document.documentElement).appendChild(box);
  }

  function ncShowPausedBadge() {
    ncWhenDomReady(function () {
      try {
        const info = NC_EARLY_EXIT; if (!info) return;
        if (document.getElementById('nc-paused-badge')) return;
        const pill = ncEl('div', 'position:fixed;right:14px;bottom:14px;z-index:2147483646;display:flex;align-items:center;gap:8px;' +
          'background:rgba(15,23,42,.92);color:#fff;padding:9px 12px;border-radius:999px;' +
          'font:500 12px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI","Microsoft YaHei",sans-serif;' +
          'box-shadow:0 8px 26px rgba(15,23,42,.32);cursor:pointer;max-width:80vw;user-select:none');
        pill.id = 'nc-paused-badge';
        pill.title = 'NetClean：本站已暂停，点击管理';
        const tx = ncEl('span', '', '\u23F8 本站已暂停 · ' + info.title);
        const x = ncEl('span', 'opacity:.55;font-size:16px;line-height:12px;padding:0 2px', '\u00D7');
        x.title = '关闭提示';
        pill.appendChild(tx); pill.appendChild(x);
        const shrink = setTimeout(function () { try { tx.style.display = 'none'; } catch (e) {} }, 8000);
        pill.addEventListener('click', function (e) {
          if (e.target === x) { clearTimeout(shrink); pill.remove(); return; }
          ncOpenRescue();
        });
        (document.body || document.documentElement).appendChild(pill);
      } catch (e) { console.error('[NetClean] 暂停提示胶囊渲染失败', e); }
    });
  }

  let _adBadgeEl = null, _adBadgeFirstToastDone = false, _adBadgeRafPending = false;
  function ncUpdateAdBadge() {
    try {
      const cfg = getScriptCfg();
      if (cfg.adBadge !== true) { if (_adBadgeEl) { _adBadgeEl.remove(); _adBadgeEl = null; } return; }
      if (BLOCKING_PAUSED) return;
      if (!_adBadgeEl || !document.body || !document.body.contains(_adBadgeEl)) {
        if (document.getElementById('nc-paused-badge')) return;
        _adBadgeEl = ncEl('div', 'position:fixed;right:14px;bottom:14px;z-index:2147483646;display:flex;align-items:center;gap:6px;' +
          'background:rgba(22,119,255,.94);color:#fff;padding:7px 11px;border-radius:999px;' +
          'font:600 12px/1.3 -apple-system,BlinkMacSystemFont,"Segoe UI","Microsoft YaHei",sans-serif;' +
          'box-shadow:0 8px 24px rgba(22,119,255,.32);cursor:pointer;user-select:none;transition:transform .18s, box-shadow .18s');
        _adBadgeEl.id = 'nc-ad-badge';
        _adBadgeEl.title = 'NetClean：本次已拦截的广告数量，点击查看明细 / 管理';
        _adBadgeEl.addEventListener('mouseenter', function () { _adBadgeEl.style.transform = 'translateY(-2px)'; });
        _adBadgeEl.addEventListener('mouseleave', function () { _adBadgeEl.style.transform = ''; });
        _adBadgeEl.addEventListener('click', function () { ncShowAdBadgeDetail(); });
        (document.body || document.documentElement).appendChild(_adBadgeEl);
      }
      const n = STATS.skippedAds;
      _adBadgeEl.innerHTML = '<span style="font-size:13px">\u{1F6E1}</span><span>' + (n > 9999 ? '9999+' : n) + '</span>';

      if (n > 0 && !_adBadgeFirstToastDone) {
        _adBadgeFirstToastDone = true;
        try { zkToast('已拦截 ' + n + ' 个广告 · 右下角可查看明细', { type: 'ok', dur: 3200 }); } catch (e) {}
      }
    } catch (e) {}
  }

  function ncScheduleAdBadge() {
    if (_adBadgeRafPending) return;
    _adBadgeRafPending = true;
    const run = function () { _adBadgeRafPending = false; ncUpdateAdBadge(); };
    try { requestAnimationFrame(run); } catch (e) { run(); }
  }

  function ncShowAdBadgeDetail() {
    try {
      const old = document.getElementById('nc-ad-badge-detail'); if (old) old.remove();
      const total = totalBlocked, site = siteBlocked[HOST] || 0, sess = STATS.skippedAds;
      const d = ncEl('div', 'position:fixed;right:14px;bottom:60px;z-index:2147483647;min-width:210px;' +
        'background:#fff;color:#1f2937;border-radius:12px;padding:14px 16px;' +
        'box-shadow:0 16px 44px rgba(15,23,42,.22);font:400 12.5px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI","Microsoft YaHei",sans-serif;');
      d.id = 'nc-ad-badge-detail';
      const row = (k, v) => '<div style="display:flex;justify-content:space-between;gap:18px"><span style="color:#64748b">' + k + '</span><b style="color:#0f172a">' + v + '</b></div>';
      const todayRec = ncStatsDaily[ncTodayKey()];
      const today = (todayRec && todayRec.n) || 0;
      d.innerHTML = ''
        + '<div style="font-size:13px;font-weight:700;margin-bottom:8px;color:#0f172a">\u{1F6E1} 广告拦截明细</div>'
        + row('本次访问', sess)
        + row('今日拦截', today)
        + row('累计拦截', total)
        + row('当前站点（' + (HOST || '—') + '）', site)
        + row('已节省时间（估算）', ncFmtDuration(ncSavedSeconds(sess)))
        + '<div style="display:flex;gap:8px;margin-top:12px">'
        +   '<button type="button" data-act="open" style="flex:1;padding:7px 10px;border:none;border-radius:8px;background:#1677ff;color:#fff;font-size:12px;font-weight:600;cursor:pointer">打开设置</button>'
        +   '<button type="button" data-act="close" style="padding:7px 12px;border:1px solid #e2e8f0;border-radius:8px;background:#fff;color:#475569;font-size:12px;font-weight:600;cursor:pointer">关闭</button>'
        + '</div>';
      (document.body || document.documentElement).appendChild(d);
      const dismiss = (e) => {
        if (d.contains(e.target)) return;
        d.remove(); document.removeEventListener('click', dismiss, true);
      };
      setTimeout(() => { document.addEventListener('click', dismiss, true); }, 0);
      d.querySelector('[data-act="open"]').onclick = () => { d.remove(); try { openSettings(); } catch (e) {} };
      d.querySelector('[data-act="close"]').onclick = () => { d.remove(); };
    } catch (e) {}
  }

  let _syncPauseUI = null;

  let _ncPanelThemeSync = null;
  let _ncThemeMediaBound = false;

  let _refreshSelLookUI = null;

  const _ncMenuIds = {};
  const _ncMenuReg = {};

  const _NC_MENU_INPLACE = (() => {
    try {
      const h = String((typeof GM_info !== 'undefined' && GM_info.scriptHandler) || '');
      const v = String((typeof GM_info !== 'undefined' && GM_info.version) || '');
      return h === 'Tampermonkey' && parseInt(v.split('.')[0], 10) >= 5;
    } catch (e) { return false; }
  })();

  function ncMenuUpsert(slot, label, fn) {
    try {
      if (typeof GM_registerMenuCommand !== 'function') return;
      const prev = _ncMenuIds[slot];
      if (_ncMenuReg[slot]) {
        if (prev != null && _NC_MENU_INPLACE) { GM_registerMenuCommand(label, fn, { id: prev }); return; }
        if (prev != null && typeof GM_unregisterMenuCommand === 'function') {
          try { GM_unregisterMenuCommand(prev); } catch (e) {}
          _ncMenuIds[slot] = null;
        } else {
          return;
        }
      }
      const id = GM_registerMenuCommand(label, fn);
      if (id != null) _ncMenuIds[slot] = id;
      _ncMenuReg[slot] = true;
    } catch (e) { console.error('[NetClean] 菜单项注册/更新失败', e); }
  }

  function ncMenuLabelPauseGlobal() { return BLOCKING_PAUSED ? t('menu.pauseOff') : t('menu.pauseOn'); }

  function ncRefreshMenuSlot(slot, label, fn) {
    if (!_ncMenuReg[slot]) return;
    ncMenuUpsert(slot, label, fn);
  }

  function ncUpdateMenuLabels() {
    try { ncRefreshMenuSlot('pauseToggle', ncMenuLabelPauseGlobal(), ncTogglePauseGlobal); } catch (e) {}
  }

  try { ncMenuUpsert('panel', t('menu.panel'), () => openSettings()); } catch (e) { console.error('[NetClean] 阶段 0 面板菜单注册失败', e); }
  try { ncMenuUpsert('pauseToggle', ncMenuLabelPauseGlobal(), ncTogglePauseGlobal); } catch (e) { console.error('[NetClean] 阶段 0 暂停菜单注册失败', e); }
  try { ncMenuUpsert('rescue', t('menu.rescue'), ncOpenRescue); } catch (e) { console.error('[NetClean] 阶段 0 急救菜单注册失败', e); }

  try { ncMenuUpsert('feedbackCopy', t('menu.feedbackCopy'), ncCopyDiagnostics); } catch (e) { console.error('[NetClean] 阶段 0 诊断菜单注册失败', e); }

  let NC_EARLY_EXIT_HIT = false;

  function ncSiteScopeGate() {
    const mode = ncSiteScopeMode();
    if (mode === 'all') return null;
    const hit = ncSiteScopeHit();
    if (mode === 'except') {
      if (!hit) return null;
      return { title: '站点级 · 名单内不生效', hint: '本站命中「名单管理 → ① 站点级 · 生效范围」的名单，且当前模式为「名单内不生效」。' };
    }
    if (hit || inKnownDomain()) return null;
    return { title: '站点级 · 仅名单内生效', hint: '「生效范围」当前为「仅名单内生效」，而本站既不在名单内、也不是内置已知站点。' };
  }
  (function ncRunSiteScopeGate() {
    const d = ncSiteScopeGate();
    if (!d) return;
    ncMarkEarlyExit('siteScope', 'siteScopeList', d.title, d.hint);
    ncShowPausedBadge();
    NC_EARLY_EXIT_HIT = true;
  })();

  function isPaused() { return BLOCKING_PAUSED; }

  function ncTogglePauseGlobal(onlyToast) {
    BLOCKING_PAUSED = !BLOCKING_PAUSED;
    try {

      const old = document.getElementById('zk-pause-indicator');
      if (old) old.remove();
      const div = document.createElement('div');
      div.id = 'zk-pause-indicator';
      div.style.cssText = 'position:fixed;top:10px;left:50%;transform:translateX(-50%);background:' + (BLOCKING_PAUSED ? '#ff5252' : '#009688') + ';color:#fff;padding:6px 20px;border-radius:20px;font-size:12px;z-index:' + NC_Z_TOP + ';font-family:sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.18);' + (BLOCKING_PAUSED ? '' : 'pointer-events:none;');
      div.textContent = BLOCKING_PAUSED
        ? '⏸️ 全网净化已暂停（点此恢复）'
        : ('▶️ 全网净化已恢复 · 已拦截 ' + STATS.skippedAds + ' 个广告');

      if (BLOCKING_PAUSED) {
        div.style.cursor = 'pointer';
        div.title = '点击恢复全网净化';
        div.addEventListener('click', function (ev) { ev.stopPropagation(); ncTogglePauseGlobal(); });
      } else {
        setTimeout(function () { if (div.parentNode) div.remove(); }, 3000);
      }
      (document.body || document.documentElement).appendChild(div);
    } catch (e) {}

    try { if (typeof _syncPauseUI === 'function') _syncPauseUI(); } catch (e) {}

    try { ncUpdateMenuLabels(); } catch (e) {}

    if (onlyToast) {
      try { notify(BLOCKING_PAUSED ? '⏸️ 全网净化已暂停（刷新页面自动恢复）' : '▶️ 全网净化已恢复', BLOCKING_PAUSED ? 'warn' : 'ok'); } catch (e) {}
    }
    return BLOCKING_PAUSED;
  }

  document.addEventListener('keydown', function(e) {
    if (e.ctrlKey && e.shiftKey && e.key === 'A' && getScriptCfg().shortcutPanel) {
      e.preventDefault();
      openSettings();
    }

    if (e.ctrlKey && e.shiftKey && e.key === 'P' && getScriptCfg().shortcutPause) {
      e.preventDefault();
      ncTogglePauseGlobal();
      return;
    }
  });

  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

  const NC_CARD_CLS = 'nc-result-card';
  const NC_SERP_ENGINES = [
    { host: 'baidu.com',  root: '#content_left', unit: '#content_left > div',
      on: () => /(\/s\?|&wd=|\?wd=|&word=)/.test(HREF()) && !inHref('&rtt='),

      mobile: { root: '#results', unit: '#results > .c-result, #results > .result-op',
        on: () => /(\/s\?|&wd=|\?wd=|&word=)/.test(HREF()) && !inHref('&rtt=') } },
    { host: 'bing.com',   root: '#b_results',    unit: '#b_results > li.b_algo',
      on: () => inHref('/search?') && inHref('q='),

      mobile: { root: '#b_results', unit: '#b_results > li.b_algo',
        on: () => inHref('/search?') && inHref('q=') } },
    { host: 'google.com', root: '#rso',          unit: null, title: 'h3',
      on: () => inHref('/search?'),

      mobile: { root: '#rso', unit: null, title: 'h3',
        on: () => inHref('/search?') } },
    { host: 'yandex.com', root: '#search-result', unit: '.serp-item',
      on: () => inHref('/search/') && inHref('text='),

      mobile: { root: '#search-result', unit: '.serp-item',
        on: () => inHref('/search/') && inHref('text=') } },
    { host: 'so.com',     root: '#container',     unit: 'li.res-list',
      on: () => inHref('so.com/s'),

      mobile: { root: null, unit: '[class^="g-card res-list"]',
        on: () => inHref('so.com/s') } }
  ];
  const onDomReady = (fn) => {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  };
  function inHost(h) { return HOST.includes(h); }
  function inHref(h) { return HREF().includes(h); }

  function zkToast(msg, opts) {
    opts = opts || {};

    if (uiLang() === 'zh-TW' && typeof msg === 'string') msg = s2t(msg);
    const type = opts.type || 'ok';

    const action = opts.action;
    const dur = opts.dur || (action ? 5000 : 2600);
    const top = !!opts.top;

    const elId = opts.elId || (top ? 'zk-toast-top' : 'zk-toast');
    let killTimer = null;
    try {
      let el = document.getElementById(elId);
      if (el) el.remove();
      el = document.createElement('div');
      el.id = elId;
      const isErr = type === 'err';
      const isWarn = type === 'warn';
      const bg = isErr
        ? 'linear-gradient(135deg,#ff5252,#ff7875)'
        : (isWarn ? 'linear-gradient(135deg,#faad14,#fbbf24)' : 'linear-gradient(135deg,#1677ff,#38bdf8)');
      const ring = isErr ? 'rgba(255,82,82,.35)' : (isWarn ? 'rgba(250,173,20,.35)' : 'rgba(22,119,255,.35)');
      const glyph = isErr ? '\u2715' : (isWarn ? '\u26a0' : '\u2713');
      el.innerHTML = '';
      const ic = document.createElement('span');
      ic.textContent = glyph;
      ic.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;margin-right:8px;border-radius:50%;background:rgba(255,255,255,.22);font-size:11px;font-weight:700;line-height:18px;flex:0 0 auto';
      const tx = document.createElement('span');
      tx.textContent = msg;
      el.appendChild(ic); el.appendChild(tx);
      if (action && typeof action.fn === 'function') {
        const ab = document.createElement('button');
        ab.type = 'button';
        ab.className = 'zk-toast-action';
        ab.textContent = action.label || '撤销';
        ab.style.cssText = 'margin-left:12px;padding:3px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.55);' +
          'background:rgba(255,255,255,.16);color:#fff;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit;flex:0 0 auto;outline:none';
        ab.addEventListener('click', function (ev) {
          ev.stopPropagation();
          clearTimeout(killTimer);
          try { action.fn(); } catch (e) {}
          el.remove();
        });
        ab.addEventListener('mouseenter', function () { ab.style.background = 'rgba(255,255,255,.3)'; });
        ab.addEventListener('mouseleave', function () { ab.style.background = 'rgba(255,255,255,.16)'; });
        el.appendChild(ab);
      }
      const offY = top ? '-14px' : '14px';
      el.style.cssText = 'position:fixed;' + (top ? 'top:calc(60px + env(safe-area-inset-top,0px));' : 'bottom:calc(30px + env(safe-area-inset-bottom,0px));') + 'left:50%;z-index:' + NC_Z_TOP + ';' +
        'background:' + bg + ';color:#fff;padding:10px 22px;border-radius:999px;' +
        'font-size:13px;font-weight:500;font-family:-apple-system,"Microsoft YaHei",sans-serif;' +
        'box-shadow:0 8px 28px ' + ring + ',0 2px 8px rgba(15,23,42,.18);' +
        'display:inline-flex;align-items:center;pointer-events:' + (action ? 'auto' : 'none') + ';max-width:min(86vw,460px);' +
        'opacity:0;transform:translateX(-50%) translateY(' + offY + ') scale(.94);' +
        'transition:opacity .26s ease,transform .32s cubic-bezier(.25,.8,.25,1)';
      requestAnimationFrame(function () {
        el.style.opacity = '1';
        el.style.transform = 'translateX(-50%) translateY(0) scale(1)';
      });
      (document.body || document.documentElement).appendChild(el);
      killTimer = setTimeout(() => {
        el.style.opacity = '0';
        el.style.transform = 'translateX(-50%) translateY(' + (top ? '-10px' : '10px') + ') scale(.96)';
        setTimeout(() => { try { el.remove(); } catch (e) {} }, 320);
      }, dur);
    } catch (e) {}
  }

  function notify(msg, type) { zkToast(msg, { type: type || 'ok', dur: 2600 }); }

  function zkDialog(opts) {
    return new Promise(function (resolve) {
      opts = opts || {};
      const title = opts.title || (opts.danger ? '危险操作' : '提示');
      const msg = opts.message || '';
      const okText = opts.okText || '确定';
      const cancelText = opts.cancelText || '取消';
      const showCancel = !!opts.showCancel;
      const danger = !!opts.danger;

      const dismissable = opts.dismissable === undefined ? !danger : !!opts.dismissable;
      const accent = danger ? '#ef4444' : '#1677ff';

      try { ncSyncUiDarkClass(); } catch (e) {}
      const old = document.getElementById('zk-dlg'); if (old) old.remove();
      const dlg = document.createElement('div');
      dlg.id = 'zk-dlg';
      dlg.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:' + NC_Z_TOP + ';background:rgba(15,23,42,.55);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;';
      const box = document.createElement('div');
      box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
      box.style.cssText = 'background:rgba(255,255,255,.66);backdrop-filter:blur(28px) saturate(1.7);-webkit-backdrop-filter:blur(28px) saturate(1.7);border:1px solid rgba(255,255,255,.55);border-radius:16px;width:400px;max-width:92vw;box-shadow:0 20px 60px rgba(0,0,0,.3),inset 0 1px 0 rgba(255,255,255,.55);overflow:hidden;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","Microsoft YaHei",sans-serif;color:#1f2937;';
      const okBtn = 'padding:9px 20px;border:none;border-radius:8px;background:' + accent + ';color:#fff;font-size:13px;font-weight:600;cursor:pointer;box-shadow:0 4px 14px ' + accent + '40;transition:filter .15s;';
      const cancelBtn = 'padding:9px 20px;border:1px solid rgba(255,255,255,.62);background:rgba(255,255,255,.34);color:#475569;font-size:13px;font-weight:600;border-radius:8px;cursor:pointer;';
      const dismissHint = dismissable
        ? '<div style="font-size:11.5px;color:#94a3b8;margin-top:8px;line-height:1.5">提示：可按 Esc 或点击此区域外部关闭</div>'
        : '<div style="font-size:11.5px;color:#94a3b8;margin-top:8px;line-height:1.5">请使用下方按钮完成操作</div>';
      box.innerHTML = ''
        + '<div style="padding:18px 20px 0;display:flex;align-items:center;gap:10px">'
        +   '<span style="width:28px;height:28px;border-radius:50%;background:' + accent + '1f;color:' + accent + ';font-size:16px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto">' + (danger ? '!' : 'i') + '</span>'
        +   '<div style="font-size:15px;font-weight:700;color:#0f172a">' + escHtml(title) + '</div>'
        + '</div>'
        + '<div style="padding:12px 20px 20px;font-size:13.5px;line-height:1.7;color:#475569;white-space:pre-line;word-break:break-word">' + escHtml(msg) + dismissHint + '</div>'
        + '<div style="display:flex;justify-content:flex-end;gap:10px;padding:14px 20px 18px;border-top:1px solid rgba(15,23,42,.08)">'
        +   (showCancel ? '<button data-act="cancel" style="' + cancelBtn + '">' + escHtml(cancelText) + '</button>' : '')
        +   '<button data-act="ok" style="' + okBtn + '">' + escHtml(okText) + '</button>'
        + '</div>';
      dlg.appendChild(box);
      (document.body || document.documentElement).appendChild(dlg);

      function onEsc(e) { if (e && e.key === 'Escape') { close(showCancel ? false : true); } }
      function cleanup() { document.removeEventListener('keydown', onEsc); }
      function close(v) { cleanup(); try { dlg.remove(); } catch (e) {} resolve(v); }

      if (dismissable) {
        document.addEventListener('keydown', onEsc);
        dlg.addEventListener('click', function (e) { if (e.target === dlg) close(showCancel ? false : true); });
      }
      const okEl = box.querySelector('[data-act="ok"]');
      const cancelEl = box.querySelector('[data-act="cancel"]');
      if (okEl) okEl.onclick = function () { close(true); };
      if (cancelEl) cancelEl.onclick = function () { close(false); };
      try { (okEl || cancelEl).focus(); } catch (e) {}
    });
  }

  function zkConfirm(message, opts) {
    const o = Object.assign({}, opts, { message: message, showCancel: true });
    if (o.dismissable === undefined) o.dismissable = false;
    return zkDialog(o);
  }

  function zkAlert(message, opts) {
    const o = Object.assign({}, opts, { message: message, showCancel: false, okText: (opts && opts.okText) || '知道了' });
    if (o.dismissable === undefined) o.dismissable = !o.danger;
    return zkDialog(o);
  }

  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

  function injectCSS() {
    if (ncSkip('css')) return;
    if (isPaused()) return;
    const cfg = getScriptCfg();
    const rules = [];

    const on = {
      baidu:  inHost('baidu.com'),
      google: inHost('google.com') || inHost('google.com.hk'),
      bing:   inHost('bing.com'),
      so:     inHost('so.com'),
      zhihu:  inHost('zhihu.com'),
      bili:   inHost('bilibili.com'),
      douban: inHost('douban.com'),
      csdn:   inHost('csdn.net'),
      yandex: inHost('yandex.com'),
      xhs:    inHost('xiaohongshu.com'),
      juejin: inHost('juejin.cn'),
      sf:     inHost('segmentfault.com')
    };

    rules.push(
      '.adsbygoogle,[id*="google_ads"],[data-google-query-id],[data-ad-status],script[src*="adsbygoogle.js"],script[src*="g.doubleclick.net"]{display:none!important}',
      'script[src*="pos.baidu.com"],iframe[src*="pos.baidu.com"]{display:none!important}',
      'iframe[src*="//googleads"],iframe[src*="mediav.com"]{display:none!important}',
      'div[class*="wwads-cn"],div[data-type="GoogleRender"],div[data-adblockkey]{display:none!important}',
      'div[id*="google_ads_iframe"],ins.adsbygoogle{display:none!important;width:0!important;height:0!important;overflow:hidden!important}',
      'div[data-testid="ad"]{display:none!important}'

    );

    if (cfg.kgbaidued && on.baidu) {
      rules.push(
        '[cmatchid],.ec-pc_mat_c_banner__cc_banner_background_b{display:none!important}',
        '.ec_wise_ad,.ec-result-inner,.c-result[srcid="xcx_multi"],.c-result[srcid="ad"],.ec-ad-result{display:none!important}',
        'div[data-module="b"],div[class*="c-container ec_resitem"],div[class*="c-container ec-container"]{display:none!important}',
        '.result-op[tpl="sp_hot_sale"],.result-op[tpl="b2b_prod"],.result-op[tpl="right_game_recommend"],.san-card[tpl="feed-ad"]{display:none!important}',
        '.ec-ad-row,.ec_ad_results,.ec_wise_pp,.ec_wise_im,.ec_adv_{display:none!important}',
        'div[class*="ec-pc_mat"][class*="ad"],div[class*="new-pmd"][class*="ad"]{display:none!important}',
        '.c-gap-top-small[class*="ad"]{display:none!important}'
      );
    }

    if (on.baidu) rules.push('html.adc-hide-baiduhot .hot-news-wrapper,html.adc-hide-baiduhot #s-hotsearch-wrapper,html.adc-hide-baiduhot .s-hotsearch-wrapper,html.adc-hide-baiduhot .hotsearch-box,html.adc-hide-baiduhot [class*="hotsearch"],html.adc-hide-baiduhot #con-ar,html.adc-hide-baiduhot #searchTag,html.adc-hide-baiduhot .guide-info-new,html.adc-hide-baiduhot .select-search-ai-guide,html.adc-hide-baiduhot .FYB_RD,html.adc-hide-baiduhot #content_right .cr-content{display:none!important}');

    if (cfg.kgbaidued && on.baidu) {
      rules.push(
        '.shop-entrance,.activity-entry,.task-list-button,.bannerdown,.aside.fixheight,.wgt-bottom-ask,.leftup,.wgt-iknow-special-business{display:none!important}',
        '.feed-recommend-list,.wgt-ads,.wgt-bottom-union,.adTopImg,.exp-topwld-tip{display:none!important}',
        '#knowledge-answer,.grid-r.qb-side,#wgt-ecom-banner,#wgt-ecom-right{display:none!important}',
        '.question-number-text-chain,.ec-pc_mat_coeus__related_link_text-content{display:none!important}',
        '.ecs-wraper,.wap-youx-change-asp,#feed-recommend,[class*="ecom-ads"]{display:none!important}',
        'div[class^="wgt-vva"]{display:none!important}'
      );
    }

    if (cfg.kgbaidued && on.baidu) {
      rules.push(
        '.yitiao-container,.configModuleBanner,.topA,.right-ad,.bottom-recommend-wrapper,.lemmaWgt-promotion-vbaike,.lemmaWgt-promotion-slide,#side_box_unionAd,#navbarAdNew,.userbar_mall{display:none!important}',
        'div[class="yitiao-content J-yitiao-content"]{display:none!important}'
      );
    }

    if (cfg.kgbaidued && on.baidu) {
      rules.push(
        '.banner-ad,.ad-box,#banurl,.vip-card,.zsj-topbar,.lastcell-dialog,.zsj-toppos,.fc-result-container{display:none!important}',
        '#fengchaoad,.adlist-wrap,.yuedu-recommend-wrap,.search-aside-adWrap,.fc-first-result-wrap,.fc-result{display:none!important}',
        '.hx-bottom-wrapper,.hx-warp,.fc-fold-page,.hx-recom-wrapper,.relative-recommend-wrapper,.fc-container,.union-ad-bottom{display:none!important}',
        '.ad-vip-close-bottom,.operation-wrapper,.relative-course-wrapper,.hot-search-wrapper,.hx-right-wrapper,#relative-videos-wrap{display:none!important}',
        '.add-has-money-pay,.top-ads-banner-wrap,.wangpan-tip,.new-user-discount-tip,.pay-vip-btn-wrap,.relative-doc-ad-wrapper,.view-like-recom-fc{display:none!important}',
        '.middle-box-root,.fc-ad-contain,.shops-hot,.b-bigpic-root,.video-rec-wrap,.fold-pager.with-margin{display:none!important}',
        '.new-guideapp-card-btn.new-guideapp-card-animation{display:none!important}'
      );
    }

    if (cfg.kgbaidued && on.baidu) {
      rules.push('li.newfcImgli,#pnlBeforeContent,.fcImgli{display:none!important}');
      rules.push('.text-link-ads,.rsresult-card,#adCard{display:none!important}');
    }

    if (cfg.kgbaidued && on.baidu) {
      rules.push(
        '#PCallpagesidebar1,#PCallpagesidebar2,.bdvideo-adver-carousel,.section-ad,.full-collunm-ad,.top-ad-cont,.side-content{display:none!important}',
        '[id*="adone"],[id*="adtwo"],#pallcommoncolumnad,#index_right_top,#qzfcadid,#pcshortchannelTopRight,#detail_adm_right,.ctt-adver1-banner{display:none!important}',
        '[id*="PCDetailPageTopRightList"],[id*="channelBannerAdver"],[id*="adv-carousel-item"],[id*="FeedAdSys"],[id*="TabAd"]{display:none!important}',
        '#searchPagefeedBanner,#searchResultAdOne,#searchHotShortSeven,#searchHotShortSevenTwo{display:none!important}'
      );
    }

    if (cfg.kgbaidued && on.baidu) {
      rules.push(
        '#fresh-share-exp-e,.wgt-income-money,.aside-pro-container,#bottom-ads-container,.magzine-list{display:none!important}',
        '.aside-wrap.wgt-cms-banner,.right-fixed-related-wrap,.ad-card,.rel-exp-feed-ad-item{display:none!important}'
      );
    }

    if (cfg.kgbaidued && on.baidu) {
      rules.push(
        '.bus-top-activity-wrap,.plat_recom_carousel,.activity_head,#branding_ads{display:none!important}',
        '#fc-wrap,#mediago-frs-aside,#mediago-tb-pb-list-aside,.fengchao-wrap,.fengchao-wrap-box{display:none!important}',
        '[id*="mediago-tb-"],[ad-dom-img]{display:none!important}',
        '#aside-ad-wrapper,.fengchao-wrap-feed,div.l_post[data-field="{}"]{display:none!important}',
        '.banner-wrapper-defensive,.fengchao-banner-defensive,.tb-banner-wrapper-defensive.tb-banner.tb-threadlist__item{display:none!important}'
      );
    }

    if (cfg.kggoogleed && on.google) {
      rules.push(
        '#taw,#bottomads,div[id*="google_ads"],div[data-google-query-id]{display:none!important}',
        'div[data-text-ad],g-more-link,div[aria-label="Ads"],div[data-hveid][jsaction*="ad"]{display:none!important}',
        '.commercial-unit-desktop-top,.commercial-unit-desktop-rhs{display:none!important}',
        '.mnr-c.xpd.O9g5cc.uUPGi{display:none!important}'
      );
    }

    if (cfg.googleAI === true && on.google) {
      rules.push('div[data-testid="ai-overview"],.hdzaWe,.cUnQKe{display:none!important}');
    }

    if (cfg.kgbinged && on.bing) {
      rules.push('.b_ad,.b_bingoad,.b_adTop,.adsLine{display:none!important}');
    }

    if (cfg.bingAI === true && on.bing) {
      rules.push('#b_sydConvCont,#b_sydResults,.b_sydConv,.cib-serp-main,.b_deep{display:none!important}');
    }

    if (cfg.kg360ed && on.so) {
      rules.push(
        'ul[class*="mh-list g-list mh-sdk-sad"],div[class*="open-screen__ad"],#__lawnImageContainer{display:none!important}',
        '#e_idea_pp,#right_show_top,#right_show,#so_kw-ad,#lm-rightbottom,#res-mediav-right,.res-mediav-right,#mohe-360pic_sad--normal,#e_map_idea,#e_idea_pp_vip_bottom{display:none!important}',
        '.aside,#js-bussiness-bot-list,#js-mod-fixed-inn,#e_idea_wenda_leftBox,li.m-spread-middle.e-buss,#mohe-360pic_ext--normal{display:none!important}',
        'li[data-from="ad"],li>div[data-so-mod="list-ad"],li>div[data-so-c="list-ad"]{display:none!important}',
        '.right-ad-concern,#J-mod-right-ad-interest,#J-mod-right-recommend,.doc-widget-rightbanner,.box-bd.cl.js-plus-body,.boxwrap{display:none!important}',
        '.rt-side,.side-mod,#card_container,div[class^="g-ad-card"],div.tg-wrap,div[data-so-biz-type]{display:none!important}',
        '.g-card.res-list.has-summary,li[data-so-mod="ad"],li.recommend-item__cm.recommend-item__no-img{display:none!important}',
        'li.v-list-item:empty,li[data-so-mod="ad"],a.link.js-ad-curl,[class*="info-flow__ad"],[class*="open-screen__ad"]{display:none!important}',
        '.left-rec-list.js-left-flow-busi,#attention,.mod-detail-normal.pt25.hide.js-mod-flow,article.card,article.card-bor,.busi-article.js-busi-article,.js-relate-list,ul.relate-list,.g-card.recflow-list.js-recflow-list,#js-sd-list{display:none!important}'
      );
    }

    if (cfg.kgzhihued && on.zhihu) {
      rules.push(
        '.Pc-card.Card,.Pc-word,.Pc-feedAd,.Banner-adsense,a.MBannerAd,a.MHotFeedAd,.Card.RelatedReadings{display:none!important}',
        '.KfeCollection-PcCollegeCard,.KfeCollection-AnswerListCard{display:none!important}',
        '.css-4k0hzb,.MobileAppHeader-link{display:none!important}',
        '.Question-sideColumn>.Sticky{display:none!important}',
        '.RichContent-actions .Button--blue,.ContentItem-actions .Button--blue{display:none!important}'
      );
    }

    if (cfg.kgbilied && on.bili) {
      rules.push(
        '.flip-view.p-relative.over-hidden.w-100{display:none!important}',
        '.bili-video-card__info--ad,.video-page-special-card,.ad-block,.ad-report.video-card-ad-small{display:none!important}',
        '.floor-single-card[data-loc-id],.banner-card,.bili-live-card__info--ad{display:none!important}',
        '.recommend-list-v1 .ad-card,.pop-live-small-mode,.bili-header__channel>div:last-child{display:none!important}',
        'a[href*="cm.bilibili.com/cm/api/fees"],a[href*="cm.bilibili.com"]{display:none!important}',
        '.video-page-special-card,.bpx-player-ending-activity{display:none!important}',
        '.login-tip,.bili-mini-login{display:none!important}'
      );
    }

    if (cfg.biliComments && on.bili) {
      rules.push(
        '.nc-bili-comments{margin:16px 0;font-size:14px;line-height:1.6}',
        '.nc-bili-cmt-head2{display:flex;align-items:center;gap:12px;border-bottom:1px solid rgba(128,128,128,.25);padding-bottom:8px}',
        '.nc-bili-cmt-title{font-size:18px;font-weight:600}',
        '.nc-bili-cmt-sort button,.nc-bili-cmt-retry{border:1px solid rgba(128,128,128,.4);background:transparent;border-radius:12px;padding:2px 10px;cursor:pointer;color:inherit}',
        '.nc-bili-cmt-sort button{margin-right:6px;font-size:12px}',
        '.nc-bili-cmt-sort button.on{background:#00a1d6;border-color:#00a1d6;color:#fff}',
        '.nc-bili-cmt-note{margin-left:auto;font-size:12px}',
        '.nc-bili-cmt-item{display:flex;gap:12px;padding:14px 0;border-bottom:1px solid rgba(128,128,128,.15)}',
        '.nc-bili-cmt-face img{width:48px;height:48px;border-radius:50%}',
        '.nc-bili-cmt-body{flex:1;min-width:0}',
        '.nc-bili-cmt-name{color:#00a1d6;font-weight:600;margin-right:8px}',
        '.nc-bili-cmt-name.nc-bili-cmt-vip{color:#fb7299}',
        '.nc-bili-cmt-time{font-size:12px;opacity:.6}',
        '.nc-bili-cmt-text{margin:4px 0;word-break:break-word;white-space:pre-wrap}',
        '.nc-bili-cmt-pics img{max-width:120px;max-height:120px;border-radius:6px;margin:4px 6px 0 0}',
        '.nc-bili-cmt-sub{background:rgba(128,128,128,.08);border-radius:6px;padding:8px 10px;margin-top:8px}',
        '.nc-bili-cmt-subitem{padding:2px 0}',
        '.nc-bili-cmt-more{border:none;background:transparent;color:#00a1d6;cursor:pointer;padding:4px 0}',
        '.nc-bili-cmt-actions{font-size:12px;margin-top:4px}',
        '.nc-bili-cmt-status{text-align:center;padding:16px 0;opacity:.7}'
      );
    }

    if (cfg.biliMobile && on.bili) {
      rules.push(
        '.m-nav-openapp,.fixed-openapp,.openapp-dialog,.caution-dialog,.gsl-callapp-dom,m-open-app.m-video-main-launchapp,.stat-openApp,.reserve-float-btn,.m-navbar .face{display:none!important}',
        '.gsl-control-btn.gsl-control-btn-quality{display:none!important}',
        '.gsl-control-btn-speed{display:flex!important}'
      );
    }

    if (cfg.kgdoubaned && on.douban) {
      rules.push(
        'div[ad-status="appended"]{display:none!important}',
        '.billboard,.login-pop,.TalionNav-static{display:none!important}'
      );
    }

    if (cfg.csdnAd && on.csdn) {
      rules.push(
        '.wwads-cn.wwads-vertical,.ad_fullWidth,#kp_box_blog_up,#kp_box_www_swiper{display:none!important}',
        '#blogExtensionBox,#kunpeng-sc-csdn-ad,.recommend-ad-box{display:none!important}',
        '.passport-login-container,.weixin-shadowbox.wap-shadowbox{display:none!important}',
        '.csdn-side-toolbar .toolbar-ad,.csdn-toolbar-ad{display:none!important}',
        '.csdn-ads{display:none!important}'
      );
    }

    if (cfg.kgyandexed && on.yandex) {
      rules.push(
        '.serp-item__ad,[class*="advert"],[data-fast-wzrd]{display:none!important}'
      );
    }

    if (cfg.xhsclean && on.xhs) {
      rules.push(
        '.login-popup-container,.login-container,.sign-container,.login-mask{display:none!important}',
        '.side-bar,.sidebar{display:none!important}',
        '.ad-badge,[class*="sponsor"],[class*="Sponsor"],[class*="promote"],[class*="Promote"]{display:none!important}'
      );
    }

    if (cfg.juejinclean && on.juejin) {
      rules.push(
        '.login-mask,.login-dialog,.auth-modal{display:none!important}',
        '.sidebar,.side-bar,.aside,.article-aside{display:none!important}',
        '[class*="wwads"],[class*="sponsor"],[class*="promote"]{display:none!important}'
      );
    }

    if (cfg.sfclean && on.sf) {
      rules.push(
        '.login-dialog,.login-mask{display:none!important}',
        '.sf-hl-ad,.article__ad,.ad-box,[class*="sf-ads"],[class*="sfAds"],.aside__ad{display:none!important}'
      );
    }

    rules.push(
      '.fixed_s{display:none!important}',
      'div.exo_wrapper{display:none!important}',
      '#HMcoupletDivleft,#HMcoupletDivright,#hbidbox,#HMRichBox{display:none!important}',
      '#fix_bottom_dom,#HMCOVER_ID1{display:none!important}',
      'div[id^="cproIframe"],div[id^="cproIframeholder"]{display:none!important}'
    );

    if (!inHost('twitter.com') && !inHost('x.com')) {
      rules.push('div.ad-container{display:none!important}');
    }

    try {
      const _hasOK = typeof CSS !== 'undefined' && CSS.supports && CSS.supports('selector(div:has(> a))');
      if (_hasOK) {
        rules.push(
          'div:has(> iframe[src*="pos.baidu.com"]){display:none!important}',
          'div:has(> a[href*="pos.baidu.com"]){display:none!important}',
          'div:has(> ins.adsbygoogle){display:none!important}',
          'div:has(> iframe[src*="googleads"]){display:none!important}'
        );
        if (cfg.kgbaidued && on.baidu) {
          rules.push('div:has(> .ec_wise_ad){display:none!important}');
        }
      }
    } catch (e) {}

    injectSearchBeautifyCSS();

    if (cfg.darkMode) {
      injectDarkModeCSS();
    }

    try {
      const _usr = ncParseSelectorRules(ncGetSelectorRules());
      for (var _ui = 0; _ui < _usr.length; _ui++) rules.push(_usr[_ui]);
    } catch (e) {}
    if (rules.length) {
      const allRules = rules.join('');

      window.__NC_CSS_RULES = rules.length;
      dbg('[NetClean] CSS 注入', rules.length, '条规则 @', HOST);
      GM_addStyle(allRules);
      registerBlockedSelectors(allRules);
    }
  }

  function ncDetectUnits(root, titleSel) {
    const titles = Array.from(root.querySelectorAll(titleSel));
    const units = [];
    for (const t of titles) {
      let el = t, guard = 0;
      while (el && el !== root && el.parentElement && el.parentElement !== root && guard++ < 12) {
        const p = el.parentElement;

        if (p.querySelectorAll(titleSel).length > 1) break;
        el = p;
      }
      if (el && el !== root && units.indexOf(el) === -1) units.push(el);
    }

    return units.filter(el => !units.some(o => o !== el && o.contains(el)));
  }

  function ncTagResultUnits() {
    for (const e of NC_SERP_ENGINES) {
      const spec = (IS_MOBILE && e.mobile) ? e.mobile : e;
      if (!inHost(e.host) || !spec.on()) continue;

      const root = spec.root ? $(spec.root) : document;
      if (!root) return 0;

      root.querySelectorAll('.' + NC_CARD_CLS).forEach(el => el.classList.remove(NC_CARD_CLS));

      const units = spec.unit ? $$(spec.unit) : ncDetectUnits(root, spec.title);
      let n = 0;
      for (const u of units) {
        const tag = u.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') continue;
        if (!(u.textContent || '').trim()) continue;

        if (u.classList.contains('c-group-wrapper') || u.classList.contains('c-group')) {
          const subs = u.querySelectorAll(':scope > .result-op');
          if (subs.length) {
            subs.forEach(s => {
              const t = s.tagName;
              if (t === 'SCRIPT' || t === 'STYLE' || t === 'NOSCRIPT') return;
              if (!(s.textContent || '').trim()) return;
              s.classList.add(NC_CARD_CLS);
              n++;
            });
            continue;
          }
        }
        u.classList.add(NC_CARD_CLS);
        n++;
      }
      return n;
    }
    return 0;
  }

  function ncCardCss(base) {
    const list = base.split(',').map(s => s.trim()).filter(Boolean);
    const j = (suffix) => list.map(s => s + suffix).join(',');
    return `
      ${base}{
        position:relative!important;
        background:#fff!important;
        border:1px solid rgba(16,24,40,.07)!important;
        border-radius:16px!important;
        padding:20px 22px!important;
        margin:0 0 16px 0!important;
        box-shadow:0 1px 2px rgba(16,24,40,.04),0 6px 16px rgba(16,24,40,.045)!important;
        box-sizing:border-box!important;
        contain:layout paint style!important;
        outline-offset:3px!important;
        transition:transform .28s cubic-bezier(.22,1,.36,1),box-shadow .28s ease,border-color .2s ease,outline-color .15s ease!important
      }
      ${j('::after')}{
        content:''!important;
        position:absolute!important;
        left:18px!important;
        right:18px!important;
        bottom:0!important;
        height:2px!important;
        background:linear-gradient(90deg,#3476d2,#00b4aa)!important;
        border-radius:2px 2px 0 0!important;
        transform:scaleX(0)!important;
        transform-origin:left center!important;
        opacity:0!important;
        transition:transform .4s cubic-bezier(.22,1,.36,1),opacity .25s ease!important;
        pointer-events:none!important;
        z-index:1!important
      }
      ${j(':hover')}{
        transform:translateY(-3px)!important;
        box-shadow:0 12px 28px rgba(52,118,210,.13)!important;
        border-color:rgba(52,118,210,.22)!important
      }
      ${j(':hover::after')}{transform:scaleX(1)!important;opacity:1!important}
      ${j(':focus-within')}{outline:2px solid rgba(52,118,210,.3)!important;outline-offset:3px!important}
      ${j(':focus-within::after')}{transform:scaleX(1)!important;opacity:.65!important}
      ${j(':active')}{transform:translateY(-1px) scale(.995)!important}
      
      ${j(' h3:not([class*="cosc-"]):not([class*="cosd-"]):not([class*="cos-"]):not([class*="pc-"]):not([class*="marklang"]):not([class*="rbk-"])')},${j(' h2:not([class*="cosc-"]):not([class*="cosd-"]):not([class*="cos-"]):not([class*="pc-"]):not([class*="marklang"]):not([class*="rbk-"])')},${j(' .t')}{
        font-size:18px!important;
        font-weight:600!important;
        line-height:1.5!important;
        margin:0 0 10px 0!important
      }
      ${j(' h3 a')},${j(' h2 a')},${j(' .t a')}{
        color:#1a0dab!important;
        text-decoration:none!important;
        transition:color .15s ease!important
      }
      ${j(' h3 a:visited')},${j(' h2 a:visited')},${j(' .t a:visited')}{color:#681da8!important}
      ${j(' h3 a:hover')},${j(' h2 a:hover')},${j(' .t a:hover')}{color:#3476d2!important;text-decoration:underline!important}
      
      ${j(' p:not([class*="cosc-"]):not([class*="cosd-"]):not([class*="cos-"]):not([class*="pc-"]):not([class*="marklang"]):not([class*="rbk-"])')},${j(' .c-abstract')},${j(' .b_caption')},${j(' .VwiC3b')},${j(' .yDYNvb')}{
        font-size:14px!important;
        line-height:1.8!important;
        color:#4d5156!important
      }
      
      ${j(' cite')},${j(' .c-color-gray')},${j(' .c-showurl')},${j(' [class*="source"]')}{
        color:#70757a!important;
        font-size:12px!important;
        font-style:normal!important
      }
      
      ${j(' img')}{border-radius:10px!important}
    `;
  }

  function ncMobileCardCss(base) {
    return `
      ${base}{
        padding:14px 16px!important;
        margin:0 0 12px 0!important;
        border-radius:12px!important
      }
      ${base}:hover{transform:none!important}
    `;
  }

  function injectSearchBeautifyCSS() {
    const cfg = getScriptCfg();
    const scopes = [];
    if (cfg.baiducss && inHost('baidu.com') && /(\/s\?|&wd=|\?wd=|&word=)/.test(HREF()) && !inHref('&rtt=')) {
      scopes.push(IS_MOBILE ? '#results' : '#content_left');
      if (!IS_MOBILE) GM_addStyle('#container,#wrapper{background:#fff!important}');
    }
    if (cfg.googlecss && inHost('google.com') && inHref('/search?')) scopes.push('#rso');
    if (cfg.bingcss && inHost('bing.com') && inHref('/search?') && inHref('q=')) scopes.push('#b_results');
    if (cfg.so360css && inHost('so.com') && inHref('so.com/s')) scopes.push(IS_MOBILE ? '[class^="g-card res-list"].' + NC_CARD_CLS : '#container');
    if (cfg.yandexcss && inHost('yandex.com') && inHref('/search/') && inHref('text=')) scopes.push('#search-result');
    if (!scopes.length) return;

    const cardSel = scopes.map(s => s.indexOf(NC_CARD_CLS) >= 0 ? s : s + ' .' + NC_CARD_CLS).join(', ');
    GM_addStyle(ncCardCss(cardSel));
    if (IS_MOBILE) GM_addStyle(ncMobileCardCss(cardSel));
  }

  const NC_FORCED_DARK = 'nc-forced-dark';

  const NC_SCAN_FLAG = 'ncScanDone';
  const NC_SCAN_VER = 'v7';
  const _ncStandDownNotified = {};
  let _ncForceScanTimer = null;
  let _ncForceObserverInited = false;
  function ncForceDarkScan() {
    try {
      const htmlEl = document.documentElement;
      if (!htmlEl || !htmlEl.classList.contains(DARK_CLASS)) return;

      const list = document.body ? document.body.querySelectorAll('*') : [];

      const max = Math.min(list.length, IS_MOBILE ? 1200 : 4000);
      for (let i = 0; i < max; i++) {
        const el = list[i];
        if (el.dataset && el.dataset[NC_SCAN_FLAG] === NC_SCAN_VER) continue;
        if (!(el instanceof window.HTMLElement)) continue;
        if (el.dataset) el.dataset[NC_SCAN_FLAG] = NC_SCAN_VER;
        const tag = el.tagName.toLowerCase();
        if (tag === 'script' || tag === 'style' || tag === 'svg' || tag === 'img' ||
            tag === 'video' || tag === 'canvas' || tag === 'iframe' || tag === 'br' || tag === 'hr') continue;

        if (tag === 'input' || tag === 'textarea' || tag === 'select' || tag === 'button' ||
            tag === 'option' || tag === 'label') continue;
        if (el.isContentEditable) continue;

        if (el.closest && el.closest('form,textarea#chat-textarea')) continue;
        if (!ncIsFineDarkSite() && el.closest && el.closest('[id$="input"],[id$="Input"],[id*="input-"],[id*="input_"],[id*="-input"],[id*="-Input"]')) continue;
        if ((el.tagName || '').toLowerCase() === 'input' ||
            (el.tagName || '').toLowerCase() === 'textarea' ||
            el.getAttribute('role') === 'textbox') continue;

        if (el.classList.contains(NC_FORCED_DARK)) el.classList.remove(NC_FORCED_DARK);

        const idAttr = el.id || '';
        if (idAttr && /^(zk-|nc-|sh-|adc-)/.test(idAttr)) continue;
        if (el.closest && el.closest('#zk-set-cleaner-settings,#zk-toast,#zk-toast-top,#zk-dlg,#nc-modal,#nc-eye-overlay,#sh-bar,#adc-onboard,#sh-trans')) continue;
        let cs;
        try { cs = window.getComputedStyle(el); } catch (e) { continue; }
        const bg = (cs && cs.backgroundColor) || '';
        const m = bg.match(/rgba?\(([^)]+)\)/);
        if (!m) continue;
        const p = m[1].split(',').map(Number);
        const alpha = p.length > 3 ? p[3] : 1;
        if (alpha < 0.5) continue;
        const lum = 0.2126 * p[0] + 0.7152 * p[1] + 0.0722 * p[2];
        if (lum < 235) continue;
        const r = el.getBoundingClientRect();
        if (r.width * r.height < 4000) continue;
        el.classList.add(NC_FORCED_DARK);
      }
    } catch (e) {}
  }
  function ncScheduleForceScan(delay) {
    try {
      if (_ncForceScanTimer) clearTimeout(_ncForceScanTimer);

      const d = Math.max(delay || 400, IS_MOBILE ? 800 : 400);
      _ncForceScanTimer = setTimeout(() => { _ncForceScanTimer = null; ncForceDarkScan(); }, d);
    } catch (e) {}
  }
  function ncInitForceDarkObserver() {
    try {
      if (_ncForceObserverInited || !window.MutationObserver || !document.body) return;
      _ncForceObserverInited = true;

      ncObserve(document.body, function (muts) {

        if (!muts.some(m => m.addedNodes && m.addedNodes.length)) return;
        ncScheduleForceScan(400);
      }, { childList: true, subtree: true });
      window.addEventListener('load', () => ncScheduleForceScan(600), { once: true });
    } catch (e) {}
  }

  const NC_DK_CARD_SEL = '#wrapper #content_left>.c-container,#wrapper #content_left>.result-op,'
    + '#wrapper #content_left>.result,#wrapper #content_left>.c-result,'
    + '#wrapper #content_left>div[tpl],#wrapper #content_left>div[srcid],'
    + '#rso div.g,#b_results li.b_algo,'
    + '#content_left .nc-result-card,#rso .nc-result-card,#b_results .nc-result-card';
  function ncIsFineDarkSite() {
    return inHost('baidu.com') || inHost('google.com') || inHost('google.com.hk') || inHost('bing.com');
  }
  function injectDarkModeCSS() {
    if (!prefersDark.matches && !getScriptCfg().darkMode) return;

    GM_addStyle('html.adc-dark-mode{color-scheme:dark!important}');

    if (ncIsFineDarkSite()) {
      GM_addStyle(`
      html.adc-dark-mode,html.adc-dark-mode body{background:#1a1a2e!important;color:#e0e0e0!important}
      html.adc-dark-mode :is(
        ${NC_DK_CARD_SEL}
      ){
        background:#16213e!important;
        color:#ccc!important;
        border-color:rgba(255,255,255,.06)!important;
        box-shadow:0 1px 2px rgba(0,0,0,.2),0 4px 12px rgba(0,0,0,.25)!important
      }
      html.adc-dark-mode :is(
        ${NC_DK_CARD_SEL}
      ):hover{
        background:#1a1a3e!important;
        border-color:rgba(126,184,255,.25)!important;
        box-shadow:0 10px 36px rgba(0,0,0,.35)!important
      }
      html.adc-dark-mode :is(
        ${NC_DK_CARD_SEL}
      ):focus-within{
        outline:2px solid rgba(126,184,255,.3)!important;
        outline-offset:2px!important
      }
      html.adc-dark-mode a{color:#7eb8ff!important}
      html.adc-dark-mode a:visited{color:#b388ff!important}
      html.adc-dark-mode input{background:#16213e!important;color:#e0e0e0!important;border-color:#333!important}
      
      html.adc-dark-mode .nc-forced-dark{background-color:#1a1a2e!important}
      html.adc-dark-mode .nc-forced-dark :not(a):not(a *):not(svg):not(svg *):not(img):not(script):not(style){color:#ccc!important}
      html.adc-dark-mode .nc-forced-dark :is(a,a *){color:#7eb8ff!important}
      
      html.adc-dark-mode #wrapper #content_left :not(a):not(a *):not(script):not(style):not(svg):not(svg *):not(img){color:#ccc!important}
      
      html.adc-dark-mode #wrapper #content_left em{color:#ffb454!important;font-style:normal}
      
      html.adc-dark-mode :is(#content_right,.cr-content,.s-hotsearch-wrapper,#con-ceiling-wrapper,#head,.s_form,#form,.s_tab,#s_tab){
        background:#16213e!important;color:#ccc!important;border-color:rgba(255,255,255,.06)!important
      }
      html.adc-dark-mode :is(#content_right,.cr-content,.s-hotsearch-wrapper,#con-ceiling-wrapper) :not(a):not(a *):not(svg):not(svg *):not(img){color:#ccc!important}
      
      html.adc-dark-mode :is(#wrapper,#wrapper_wrapper,#container){background:transparent!important}
      html.adc-dark-mode :is(#content_left,#content_right,#con-ar,#s_wrap,#page,#rs_new,#help,.se_common_footer,#foot,.s-bottom){
        background:#1a1a2e!important
      }
      
      html.adc-dark-mode #wrapper_wrapper :is(#content_left,#content_right,#con-ar,#rs_new,#page) :is(a,a *):not(em):not(em *){
        color:#7eb8ff!important
      }
      html.adc-dark-mode #wrapper_wrapper :is(#content_left,#content_right,#con-ar,#rs_new,#page) :is(a,a *):not(em):not(em *):visited{
        color:#b388ff!important
      }
      
      html.adc-dark-mode #wrapper_wrapper #content_left a em{color:#ffb454!important}
      
      
      html.adc-dark-mode #head :is(#s-top-bar,#s-top-left,#s-hotsearch-wrapper,#hotsearch-content-wrapper,.s-hotsearch-title,.s-hotsearch-content,.hotsearch-item,#lm-new,#bottom_layer,#head_wrapper,.s-center-box,.s-top-nav){
        background:#16213e!important;color:#ccc!important
      }
      html.adc-dark-mode #head :is(#s-hotsearch-wrapper,#hotsearch-content-wrapper,#lm-new) :is(a,a *):not(svg *):not(em):not(em *){
        color:#7eb8ff!important
      }
      
      html.adc-dark-mode :is(#main-wrapper,#input-root,#chat-input-main,.san-card,.chat-input-background_3edHa,.chat-input-wrapper,.chat-input-container,.right-tools-wrapper){
        background:#16213e!important;color:#e0e0e0!important;border-color:rgba(255,255,255,.08)!important
      }
      
      html.adc-dark-mode :is(#main-wrapper,#chat-input-main) textarea{background:transparent!important;color:#e0e0e0!important}
      html.adc-dark-mode :is(#main-wrapper,#chat-input-main) textarea::placeholder{color:#6b7280!important}
      
      html.adc-dark-mode :is(#main-wrapper,#input-root,#chat-input-main,.san-card) :is(a,a *):not(svg *):not(em):not(em *){color:#7eb8ff!important}
      
      html.adc-dark-mode #chat-submit-button{background:#1a1a2e!important;color:#7eb8ff!important;border-color:rgba(126,184,255,.5)!important}
      html.adc-dark-mode #chat-submit-button:hover{background:#16213e!important;color:#a8caff!important}
      
      html.adc-dark-mode :is(#s_kw_wrap,.s_ipt_wr,#s_btn_wr,.s_btn){
        background:#16213e!important;color:#e0e0e0!important;border-color:rgba(255,255,255,.08)!important
      }
      html.adc-dark-mode :is(#s_kw_wrap,.s_ipt_wr) input{background:transparent!important;color:#e0e0e0!important}
      
      html.adc-dark-mode :is(.s-hotsearch-content,.s-hotsearch-wrapper,#s-hotsearch-wrapper,.s-menu-container,#hotsearch-content-wrapper){
        background:#16213e!important;color:#e0e0e0!important;border-color:rgba(255,255,255,.08)!important
      }
      html.adc-dark-mode :is(.s-hotsearch-content,#hotsearch-content-wrapper) :is(a,a *):not(svg *){color:#e0e0e0!important}
      html.adc-dark-mode :is(.s-hotsearch-content,#hotsearch-content-wrapper) :is(a,a *):hover{color:#7eb8ff!important}
      
      html.adc-dark-mode .c-text-hot,html.adc-dark-mode .c-text-new{color:#ffb454!important}
      
      html.adc-dark-mode .guide-bub_2c8ND{background:rgba(78,110,242,.15)!important;color:#a8caff!important;border-color:rgba(126,184,255,.25)!important}
      
      html.adc-dark-mode :is(#rso,#search) :is(.MjjYud,.g){
        background:#16213e!important;color:#ccc!important;
        border-color:rgba(255,255,255,.06)!important;
        box-shadow:0 1px 2px rgba(0,0,0,.2),0 4px 12px rgba(0,0,0,.25)!important
      }
      html.adc-dark-mode #rso :not(a):not(a *):not(svg):not(svg *):not(img):not(script):not(style){color:#ccc!important}
      html.adc-dark-mode :is(#search,#rso) :is(a,a *):not(svg *){color:#8ab4f8!important}
      html.adc-dark-mode :is(#search,#rso) :is(a,a *):not(svg *):visited{color:#c58af9!important}
      `);

      if (IS_MOBILE) {
        GM_addStyle(`
        html.adc-dark-mode #results{background:#1a1a2e!important}
        html.adc-dark-mode #results .c-result,html.adc-dark-mode #results .result-op{
          background:#16213e!important;color:#ccc!important;border-color:rgba(255,255,255,.06)!important
        }
        html.adc-dark-mode #results .c-result a,html.adc-dark-mode #results .result-op a{color:#7eb8ff!important}
        html.adc-dark-mode #results :not(a):not(a *):not(svg):not(svg *):not(img):not(script):not(style):not(input):not(textarea):not(select){color:#ccc!important}
        html.adc-dark-mode #results em{color:#ffb454!important;font-style:normal}
        html.adc-dark-mode #page{background:#1a1a2e!important}
        `);
      }
      return;
    }

    GM_addStyle(`
      html.adc-dark-mode{filter:invert(1) hue-rotate(180deg)!important;background:#fff!important}
      
      html.adc-dark-mode :is(img,video,picture,canvas,iframe,embed,object,[style*="background-image"]){filter:invert(1) hue-rotate(180deg)}
      
      html.adc-dark-mode img[src*=".svg"]{filter:invert(1) hue-rotate(180deg)}
      
      html.adc-dark-mode :is(#zk-set-cleaner-settings,#zk-set-help-backdrop,#zk-set-help-pop,#zk-bk-mgr,#zk-dlg,#nc-modal,#zk-toast,#zk-toast-top,#zk-pause-indicator,#nc-paused-badge,#nc-ad-badge,#nc-ad-badge-detail,#nc-rescue-box,#sh-bar,#sh-trans,.sh-toast,#adc-onboard){filter:invert(1) hue-rotate(180deg)}
      
      html.adc-dark-mode body{position:relative!important}
      html.adc-dark-mode #nc-eye-overlay{position:absolute!important;height:100%!important;filter:invert(1) hue-rotate(180deg)}
    `);
  }

  function initRequestInterceptor() {

    if (ncSkip('net') || inHost('csdn.net')) return;
    const cfg = getScriptCfg();
    const adDomains = [
      'doubleclick.net', 'googlesyndication.com', 'googleadservices.com',
      'pos.baidu.com', 'cpro.baidu.com', 'eiv.baidu.com', 'mobads.baidu.com',
      'mediav.com', 'tanx.com', 'mmstat.com', 'cpro.baidustatic.com',
      'cm.bilibili.com/cm/api/fees', 'api.bilibili.com/x/web-interface/promote',
      'wwads.cn', 'kunpeng-sc.csdn.net', 'kunpeng.csdn.net',
      'pstatp.com/obj/tetris', 's0.pstatp.com', 's3.pstatp.com',
      'adsmind.gdtimg.com', 'sdkclick.qcloud.com',
      'alog.umeng.com', 'umtrack.com',
      'youku.com/html/player/ad/', 'valp.atm.youku.com', 'valf.atm.youku.com',
      'livep.l.qq.com', 'ads.privacy.qq.com', 'btrace.video.qq.com'
    ];

    function isAdRequest(url) {
      if (!url || typeof url !== 'string') return false;
      return adDomains.some(d => url.includes(d));
    }

    function incBlocked(count) {
      if (!count) return;
      ncBumpStats(count, 'net');
      persistTotalStats();
      try { ncScheduleAdBadge(); } catch (e) {}
    }

    const origFetch = window.fetch;
    window.fetch = function(input, init) {
      const url = typeof input === 'string' ? input : (input && input.url ? input.url : '');
      if (!isPaused() && isAdRequest(url)) {
        incBlocked(1);
        return Promise.reject(new Error('Ad request blocked'));
      }
      return origFetch.apply(this, arguments);
    };

    const origOpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function(method, url) {
      if (!isPaused() && isAdRequest(url)) {
        this._blocked = true;
        incBlocked(1);
      }
      return origOpen.apply(this, arguments);
    };
    const origSend = XMLHttpRequest.prototype.send;
    XMLHttpRequest.prototype.send = function() {
      if (this._blocked) {
        this.abort();
        return;
      }
      return origSend.apply(this, arguments);
    };
  }

  const handlerRegistry = { _all: [] };
  let _activeHandlersCache = null;
  function registerHandler(fn, hosts) {
    _activeHandlersCache = null;
    if (!hosts || !hosts.length) {

      if (!handlerRegistry._all.includes(fn)) handlerRegistry._all.push(fn);
      return;
    }
    for (const h of hosts) {
      handlerRegistry[h] = handlerRegistry[h] || [];
      if (!handlerRegistry[h].includes(fn)) handlerRegistry[h].push(fn);
    }
  }
  function getActiveHandlers() {
    if (_activeHandlersCache !== null) return _activeHandlersCache;
    const all = handlerRegistry._all.slice();
    for (const host in handlerRegistry) {
      if (host !== '_all' && HOST.includes(host)) all.push(...handlerRegistry[host]);
    }
    _activeHandlersCache = all;
    return all;
  }

  function scheduleProcess() {
    if (scheduleProcess._pending) return;
    scheduleProcess._pending = true;
    const idle = window.requestIdleCallback;
    if (idle) {
      idle(() => {
        scheduleProcess._pending = false;
        if (isPaused()) return;

        getActiveHandlers().forEach(fn => {
          try { fn(); }
          catch (e) { window.__NC_LAST_ERR = e; dbg('[NetClean] handler 异常', (fn && fn.name) || fn, e); }
        });
        countBlockedAds();
      }, { timeout: 100 });
    } else {
      (window.requestAnimationFrame || (fn => setTimeout(fn, 16)))(() => {
        scheduleProcess._pending = false;
        if (isPaused()) return;

        getActiveHandlers().forEach(fn => {
          try { fn(); }
          catch (e) { window.__NC_LAST_ERR = e; dbg('[NetClean] handler 异常', (fn && fn.name) || fn, e); }
        });
        countBlockedAds();
      });
    }
  }

  const _NC_OBS_SKIP_TAGS = { SCRIPT: 1, STYLE: 1, SVG: 1 };
  function _ncMutHasUsefulAdded(muts) {
    for (let i = 0; i < muts.length; i++) {
      const added = muts[i].addedNodes;
      if (!added) continue;
      for (let j = 0; j < added.length; j++) {
        const n = added[j];
        if (!n || n.nodeType !== 1) continue;
        if (_NC_OBS_SKIP_TAGS[n.tagName]) continue;
        if (n.closest && n.closest('svg')) continue;
        return true;
      }
    }
    return false;
  }

  function startObserver() {
    if (ncSkip('obs')) return;
    let debounceTimer;
    function waitForBody() {
      if (document.body) {

        ncObserve(document.body, function (mutations) {
          if (!_ncMutHasUsefulAdded(mutations)) return;
          clearTimeout(debounceTimer);
          debounceTimer = setTimeout(scheduleProcess, 120);
        }, { childList: true, subtree: true });

        document.addEventListener('visibilitychange', () => { if (!document.hidden) scheduleProcess(); });
        scheduleProcess();
      } else {
        requestAnimationFrame(waitForBody);
      }
    }
    waitForBody();
  }

  const _ncObsMap = (typeof WeakMap !== 'undefined') ? new WeakMap() : null;
  function _mergeObsOptions(a, b) {
    const o = {
      childList: !!(a.childList || b.childList),
      subtree: !!(a.subtree || b.subtree),
      attributes: !!(a.attributes || b.attributes),
      characterData: !!(a.characterData || b.characterData)
    };
    if (o.attributes) {
      const f = {};
      (a.attributeFilter || []).forEach(function (x) { f[x] = 1; });
      (b.attributeFilter || []).forEach(function (x) { f[x] = 1; });
      const keys = Object.keys(f);
      if (keys.length) o.attributeFilter = keys;
    }
    return o;
  }
  function ncObserve(target, cb, opts) {
    if (!target || typeof cb !== 'function') return function () {};
    if (!_ncObsMap) {

      let o = null;
      try { o = new MutationObserver(cb); o.observe(target, opts || { childList: true, subtree: true }); } catch (e) {}
      return function () { try { if (o) o.disconnect(); } catch (e) {} };
    }
    let entry = _ncObsMap.get(target);
    if (!entry) {
      const options = opts || { childList: true, subtree: true };
      const cbs = new Set();
      const observer = new MutationObserver(function (muts) {
        if (document.hidden) return;
        cbs.forEach(function (fn) { try { fn(muts); } catch (e) {} });
      });
      try { observer.observe(target, options); } catch (e) { return function () {}; }
      entry = { observer: observer, cbs: cbs, options: options };
      _ncObsMap.set(target, entry);
    } else if (opts) {

      const merged = _mergeObsOptions(entry.options, opts);
      if (JSON.stringify(merged) !== JSON.stringify(entry.options)) {
        entry.options = merged;
        try { entry.observer.observe(target, merged); } catch (e) {}
      }
    }
    entry.cbs.add(cb);
    return function ncUnobserve() {
      const e = _ncObsMap.get(target);
      if (!e) return;
      e.cbs.delete(cb);
      if (e.cbs.size === 0) {
        try { e.observer.disconnect(); } catch (err) {}
        _ncObsMap.delete(target);
      }
    };
  }

  function ncVideoPrerollAdSkip(skipSel, vipSel) {
    let _prerollT;
    ncObserve(document.body, function (muts) {
      if (!_ncMutHasUsefulAdded(muts)) return;
      clearTimeout(_prerollT);
      _prerollT = setTimeout(() => {
        $$(skipSel).forEach(btn => { btn.click(); ncBumpStats(1, 'video'); });
        $$(vipSel).forEach(el => el.style.display = 'none');
      }, 150);
    }, { childList: true, subtree: true });
  }

  const NC_PASSIVE_BUDGET = 200;
  let _passiveQueue = null;
  function _ncPassiveHideIframe(iframe) {
    const src = iframe.src;
    if (!src) return;
    const safeIframes = ['recaptcha.google', 'captcha.qq.com', 'alicdn.com', 'aliyun.com',
      'taobao.com', 'qq.com', 'youku.com', 'bilibili.com', 'youtube.com', 'zhihu.com', 'baidu.com'];
    if (safeIframes.some(s => src.includes(s))) return;
    if (src.startsWith('http') && !src.includes(HOST)) {
      NC_PASSIVE_DIAG.iframes++;
      ncHideEl(iframe);
    }
  }
  function _ncPassiveCheckImg(img, ctx) {

    if (!img.offsetParent || img.getAttribute(PROCESSED)) return;
    if (img.closest && img.closest('video,[role="video"],.html5-video-player,.bpx-player-video-wrap,article,#content_views,.article_content,.blog-content-box,main')) return;
    const rect = img.getBoundingClientRect();
    if (rect.top >= 50 && img.offsetWidth >= ctx.winW && img.offsetHeight <= ctx.maxH && img.offsetHeight > 10) {
      NC_PASSIVE_DIAG.imgs++;
      ncHideEl(img);
    }
  }
  function _ncPassiveCheckFixed(el) {

    if (el.getAttribute(PROCESSED)) return;
    el.setAttribute(PROCESSED, '1');
    const cs = getComputedStyle(el);
    if (cs.position !== 'fixed') return;
    if (el.querySelector && el.querySelector('video')) return;
    if (el.closest && el.closest('video,[role="video"],.html5-video-player,.bpx-player-video-wrap,article')) return;
    if (el.className && /\bnav\b/i.test(String(el.className))) return;
    const imgs = $$('img', el);
    if (!imgs.length) return;
    const img = imgs[0];
    const elArea = el.offsetWidth * el.offsetHeight;
    if (elArea === 0) return;
    if (elArea > window.innerWidth * window.innerHeight * 0.3) { NC_PASSIVE_DIAG.skipped++; return; }
    if (el.innerText && el.innerText.trim().length > 80) { NC_PASSIVE_DIAG.skipped++; return; }
    if (el.querySelector && el.querySelector('#content_views,.article_content,.blog-content-box,main,article')) { NC_PASSIVE_DIAG.skipped++; return; }
    const imgArea = img.offsetWidth * img.offsetHeight;
    if (imgArea >= elArea * 0.8 || !el.textContent.trim()) {
      NC_PASSIVE_DIAG.fixed++;
      ncHideEl(el);
    }
  }
  function _ncPassiveDrain() {
    const q = _passiveQueue;
    if (!q) return;
    let budget = NC_PASSIVE_BUDGET;
    while (budget > 0) {
      let el = null, kind = 0;
      if (q.i1 < q.iframes.length) { el = q.iframes[q.i1++]; kind = 1; }
      else if (q.i2 < q.imgs.length) { el = q.imgs[q.i2++]; kind = 2; }
      else if (q.i3 < q.fixed.length) { el = q.fixed[q.i3++]; kind = 3; }
      else break;
      budget--;
      try {
        if (kind === 1) _ncPassiveHideIframe(el);
        else if (kind === 2) _ncPassiveCheckImg(el, q.ctx);
        else _ncPassiveCheckFixed(el);
      } catch (e) {}
    }
    if (q.i1 < q.iframes.length || q.i2 < q.imgs.length || q.i3 < q.fixed.length) {
      (window.requestAnimationFrame || function (fn) { setTimeout(fn, 16); })(function () {
        if (_passiveQueue === q) _ncPassiveDrain();
      });
    } else if (_passiveQueue === q) {
      _passiveQueue = null;
    }
  }
  function _ncPassiveEnqueue(iframes, imgs, fixed, ctx) {
    _passiveQueue = { iframes: iframes, imgs: imgs, fixed: fixed, i1: 0, i2: 0, i3: 0, ctx: ctx };
    _ncPassiveDrain();
  }
  let _passiveLoginChecked = false, _passiveLoginAllow = true;
  let _passiveAt = 0;
  function passiveAdBlock() {

    const _now = Date.now();
    if (_now - _passiveAt < 400) return;
    _passiveAt = _now;
    const cfg = getScriptCfg();

    if ((!cfg.kgpingbis || cfg.kgpingbis === 'off') && !cfg.kgpingbiiframe) return;

    if (cfg.kgpingbis !== 'all' && !inKnownDomain()) return;

    let allow = true;
    const loginHosts = ['suning.com', 'vip.com', 'jd.com', 'taobao.com', 'mall.com', 'tmall.com'];
    if (loginHosts.some(h => inHost(h))) allow = false;

    if (allow && !_passiveLoginChecked) {
      _passiveLoginChecked = true;
      const inputs = $$('input:visible, [type="password"], [type="email"]');
      for (const inp of inputs) {
        const ph = inp.placeholder || '';
        const nm = (inp.name || '').toLowerCase();
        if (/手机|邮箱|账号|密码|注册|username|password|email|phone|code/.test(nm + ph)) {
          _passiveLoginAllow = allow = false; break;
        }
      }
    }
    if (!_passiveLoginAllow) return;

    let _iframes = [], _imgs = [], _fixed = [];
    let _ctx = null;
    if (cfg.kgpingbiiframe && allow) _iframes = $$('iframe');
    if (cfg.kgpingbis !== 'off' && allow) {
      NC_PASSIVE_DIAG.runs++; NC_PASSIVE_DIAG.lastAt = Date.now();
      _ctx = {
        winW: window.innerWidth * (IS_MOBILE ? 0.9 : 0.8),
        maxH: IS_MOBILE ? 150 : 200
      };
      _imgs = $$('img');
      _fixed = $$('[style*="position:fixed"], [style*="position: fixed"]');
    }
    if (_iframes.length || _imgs.length || _fixed.length) _ncPassiveEnqueue(_iframes, _imgs, _fixed, _ctx);
  }

  function processBaidu() {
    if (!inHost('baidu.com')) return;
    const cfg = getScriptCfg();
    updateBaiduHotClass();

    if (cfg.kgbaidued && (/^(https:\/\/www\.baidu\.com\/?(\?.*)?)$/.test(HREF()) || inHref('www.baidu.com/?'))) {
      $$('.san-card[tpl="feed-ad"],.s-news-wrapper .s-news-item[data-lnnc]').forEach(el => el.remove());
    }

    ncTagResultUnits();

    if (inHref('baijiahao.baidu.com/s') && cfg.baiduhot) {
      $$('[class^="index-module_topList"]').forEach(el => el.remove());
    }

    if (inHref('www.baidu.com/s') && !inHref('&rtt=')) {

      if (cfg.kgbaidued) {
        $$('.c-result[srcid="xcx_multi"]').forEach(el => el.remove());
      }

      $$('.hint_right_middle').forEach(el => el.remove());

      if (cfg.kgbaidued) {
        $$('#content_left .c-container,.c-result-content').forEach(el => {
          if (el.getAttribute('nc-ad-checked')) return;
          el.setAttribute('nc-ad-checked', '1');
          for (const s of $$('span', el)) {
            const t = (s.textContent || '').trim();
            if (t === '广告' || t === '推广' || t === '商业推广') { el.remove(); return; }
          }
        });
      }

      processBaiduResults(cfg);
    }

    if (inHref('.baidu.com/s') && !inHref('&rtt=') && IS_MOBILE) {

      if (cfg.baidumenu && !$('.zxbcopenxcd')) {
        const btn = document.createElement('div');
        btn.className = 'zxbcopenxcd';
        btn.textContent = '⚙️';
        btn.style.cssText = 'position:fixed;top:auto;bottom:calc(92px + env(safe-area-inset-bottom));right:calc(14px + env(safe-area-inset-right));width:46px;height:46px;background:#1677ff;color:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:20px;z-index:999999;cursor:pointer;box-shadow:0 2px 12px rgba(22,119,255,.3)';
        onDomReady(() => { if (document.body) document.body.appendChild(btn); });
        btn.addEventListener('click', () => openSettings());
        setTimeout(() => { if (btn) btn.style.display = 'none'; }, 3000);
      }

      $$('.c-result-content,.result.c-container.new-pmd .c-result-content').forEach(el => {
        if (el.getAttribute('nc-filtered')) return;
        el.setAttribute('nc-filtered', '1');
        if (ncContentBlock(cfg)) {
          const text = el.textContent || '';
          if (_kwHit(text)) { el.remove(); return; }
        }
      });

      $$('.c-result.result').forEach(el => {
        if (el.getAttribute('nc-url-done')) return;
        el.setAttribute('nc-url-done', '1');
        try {
          let durl = '';
          const logAttr = el.getAttribute('data-log');
          if (logAttr) { const log = JSON.parse(logAttr); durl = log.mu || ''; }
          if (!durl) return;
          if (cfg.baidulogo) {
            try {
              const domain = new URL(durl).hostname;
              const h3 = $('h3', el);
              if (h3) insertFavicon(h3, domain);
            } catch(e) {}
          }
          if (ncContentBlock(cfg) && cfg.baidulianjie) {
            if (_urlHit(durl)) { el.remove(); return; }
          }
        } catch(e) {}
      });
    }

    if (inHref('baidu.com/sf/vsearch?pd=image_content') && cfg.kgbaidued) {
      $$('[class^="sfc-image-content-waterfall-item"]').forEach(el => {
        if ($('.sfc-image-content-img-toolbar-ad-text', el) || $('.commodity-row-item', el)) el.remove();
      });
    }

    if (inHref('map.baidu.com/search')) {
      $$('.damoce-search-item.damoce-search-item-nopoi').forEach(el => el.remove());
    }

    if (inHref('jingyan.baidu.com/search')) {
      $$('.ec_ad').forEach(el => { const p = el.parentElement; el.remove(); if (p) p.remove(); });
    }

    if ((inHref('video.baidu.com') || inHref('v.baidu.com')) && cfg.kgbaidued) {
      $$('#pcshortchannelTopRight,#__lawnImageContainer').forEach(el => {
        let p = el; for (let i = 0; i < 3 && p; i++) p = p.parentElement;
        if (p) p.remove();
      });
      $$('[id*="channelColumn"],[id*="ChannelColumn"],[id*="pc"],[id*="PC"]').forEach(el => {
        if (el.parentElement) el.parentElement.remove();
      });
      $$('#searchMoreLong,#psBottomColumn').forEach(el => {
        if (el.parentElement) el.parentElement.remove();
      });
    }
  }

  function processBaiduResults(cfg) {
    $$('#content_left > div').forEach(item => {
      if (item.getAttribute(PROCESSED)) return;
      item.setAttribute(PROCESSED, '1');

      const h3link = $('h3 a', item);
      if (!h3link) return;
      let url = h3link.href;

      const spans = $$('span', item);
      for (const s of spans) {
        if (/^(广告|推广|商业推广)$/.test(s.textContent)) {
          if (cfg.kgbaidued) { item.remove(); return; }
        }
      }

      if (ncContentBlock(cfg)) {
        const text = (h3link.textContent || '') + ($('.c-abstract', item)?.textContent || '');
        if (_kwHit(text)) { item.remove(); return; }
      }

      if (url && url.includes('baidu.com/link?')) {
        if (!url.includes('eqid')) url += '&wd=&eqid=';
        try { ncNetLog(url, 'baiduLink'); } catch (e) {}
        GM_xmlhttpRequest({
          method: 'GET', timeout: 2000, url: url,
          onload: function(resp) {
            if (!resp.responseText) return;
            const m = resp.responseText.match(/URL='([^']*)'/);
            if (!m) return;
            const realUrl = m[1];
            h3link.href = realUrl;

            if (ncContentBlock(cfg) && cfg.baidulianjie) {
              if (_urlHit(realUrl)) { item.remove(); return; }
            }
            if (cfg.baidulogo) {
              try {
                const domain = new URL(realUrl).hostname;
                const h3 = h3link.closest('h3');
                if (h3) insertFavicon(h3, domain);
              } catch(e) {}
            }
          }
        });
      }

      if (cfg.baidulogo && url && !url.includes('baidu.com/link?')) {
        try {
          const domain = new URL(url).hostname;
          const h3 = h3link.closest('h3');
          if (h3) insertFavicon(h3, domain);
        } catch(e) {}
      }
    });
  }

  function processGoogle() {
    if (!inHost('google.com') || !inHref('/search?')) return;
    const cfg = getScriptCfg();

    if (!$('#bingconfig_btn')) {
      const hdtb = $('#hdtb-tls');
      if (hdtb) {
        const btn = document.createElement('a');
        btn.id = 'bingconfig_btn';
        btn.className = 'gb_Sc';
        btn.style.cssText = 'border:1px solid transparent;text-align:center;border-radius:2px;line-height:19px;cursor:pointer;margin-left:-1px;padding:4px 11px;margin-right:-11px';
        btn.textContent = '⚙️';
        btn.href = 'javascript:void(0)';
        btn.addEventListener('click', (e) => { e.preventDefault(); openSettings(); });
        hdtb.insertBefore(btn, hdtb.firstChild);
      }
    }

    if (cfg.googleAI === true) {
      $$('div[data-testid="ai-overview"],.hdzaWe,.cUnQKe').forEach(el => el.remove());
    }

    ncTagResultUnits();

    if (!ncContentBlock(cfg)) return;
    $$('#rso .' + NC_CARD_CLS).forEach(item => {
      if (item.getAttribute(PROCESSED)) return;
      item.setAttribute(PROCESSED, '1');
      const link = $('a', item);
      if (!link) return;
      let url = link.href;

      if (url.startsWith('/url?') && url.includes('&url=')) {
        const m = url.match(/&url=([^&]+)/);
        if (m) { url = decodeURIComponent(m[1]); link.href = url; }
      }

      if (cfg.baidulogo && !link.getAttribute('zlogo') && $('h3', link)) {
        link.setAttribute('zlogo', '1');
        try {
          const domain = new URL(url).hostname;
          const h3 = $('h3', link);
          if (h3) insertFavicon(h3, domain);
        } catch(e) {}
      }

      const text = item.textContent || '';
      if (cfg.baidulianjie) {
        if (_urlHit(url)) { item.remove(); return; }
      }
      if (_kwHit(text)) { item.remove(); return; }
    });
  }

  function processBing() {
    if (!inHost('bing.com') || !inHref('/search?') || !inHref('q=')) return;
    const cfg = getScriptCfg();

    if (!$('#bingconfig_btn')) {
      const sc = $('#id_sc');
      if (sc) {
        const span = document.createElement('span');
        span.id = 'bingconfig_btn';
        span.className = 'cbtn';
        span.style.cssText = 'line-height:45px;margin-left:20px;margin-right:20px';
        span.innerHTML = `<input type="button" value="⚙️ 控制面板" class="zk-open-settings" style="cursor:pointer">`;
        span.querySelector('.zk-open-settings').addEventListener('click', () => openSettings());
        sc.parentElement.insertBefore(span, sc);
      }
    }

    if (cfg.kgbinged) {
      $$('.b_algo').forEach(el => {
        const text = el.textContent || '';
        const attr = $('p[class]', el);
        if (text.includes('广告') && attr) el.remove();
      });
    }

    if (cfg.bingAI === true) {
      $$('#b_sydConvCont,#b_sydResults,.b_sydConv,.cib-serp-main,.b_deep').forEach(el => el.remove());
    }

    ncTagResultUnits();

    if (ncContentBlock(cfg)) {

      $$('#b_results .' + NC_CARD_CLS).forEach(item => {
        if (item.getAttribute(PROCESSED)) return;
        item.setAttribute(PROCESSED, '1');
        const link = $('h2 a', item);
        if (!link) return;
        const url = link.href;
        const text = item.textContent || '';
        if (cfg.baidulianjie) {
          if (_urlHit(url)) { item.remove(); return; }
        }
        if (_kwHit(text)) { item.remove(); return; }
      });
    }
  }

  function process360() {
    if (!inHost('so.com')) return;
    const cfg = getScriptCfg();

    ncTagResultUnits();

    if (HREF() === 'https://www.so.com/' || HREF() === 'https://www.so.com' || inHref('www.so.com/?')) {
      if (cfg.kg360ed) {
        $$('#lawnFooterCloseBtn').forEach(el => el.click());
        $$('#res_news_flow li').forEach(li => {
          const txt = $('span.txt', li);
          if (txt && txt.textContent === '广告') li.remove();
        });
      }
    }

    if (inHref('so.com/s')) {
      if (cfg.kg360ed) {
        $$('div.close').forEach(el => el.click());
        $$('.title.home-nav').forEach(el => {
          el.href = 'javascript:void(0)';
          el.textContent = '控制面板';
          el.addEventListener('click', (e) => { e.preventDefault(); openSettings(); });
        });
      }
      $$('li.res-list').forEach(item => {
        if (item.getAttribute(PROCESSED)) return;
        item.setAttribute(PROCESSED, '1');
        const h3link = $('h3 a', item);
        let url = h3link ? (h3link.getAttribute('data-mdurl') || h3link.href) : '';
        const text = item.textContent || '';
        if (url && ncContentBlock(cfg)) {
          if (cfg.baidulianjie) {
            if (_urlHit(url)) { item.remove(); return; }
          }
          if (_kwHit(text)) { item.remove(); return; }
        }
      });
    }

    if (inHref('m.so.com/s') && ncContentBlock(cfg)) {
      $$('[class^="g-card res-list"]').forEach(item => {
        if (item.getAttribute('kw-done')) return;
        item.setAttribute('kw-done', '1');
        const text = item.textContent || '';
        if (_kwHit(text)) { item.remove(); return; }
        const link = $('a', item);
        if (link) {
          let url = decodeURIComponent(link.href.replace(/https:\/\/m\.so\.com\/jump\?u=/g, ''));
          link.href = url;
          if (_urlHit(url)) { item.remove(); return; }
        }
      });
    }

    if (cfg.kg360ed) {
      if (inHref('news.so.com')) $$('li[data-from="ad"]').forEach(el => el.remove());
      if (inHref('tv.360kan.com')) $$('li>div[data-so-mod="list-ad"],li>div[data-so-c="list-ad"]').forEach(el => el.remove());
      if (inHref('image.so.com')) {

        $$('li.cell').forEach(li => { const s = $('s', li); if (s && (s.textContent || '').trim() === '广告') li.remove(); });
      }
      if (inHref('ly.so.com')) {
        $$('.f-list-wrap li').forEach(li => { if ($('i', li)) li.remove(); });
      }
      if (inHref('wenda.so.com')) {
        $$('.left-rec-list.js-left-flow-busi,#attention,.mod-detail-normal.pt25.hide.js-mod-flow,article.card,article.card-bor,.busi-article.js-busi-article,.js-relate-list,ul.relate-list,.g-card.recflow-list.js-recflow-list,#js-sd-list').forEach(el => el.remove());
      }
      if (inHref('360kan.com')) {
        $$('li.v-list-item:empty,li[data-so-mod="ad"],a.link.js-ad-curl,[class*="info-flow__ad"],[class*="open-screen__ad"]').forEach(el => el.remove());
      }
    }
  }

  function processYandex() {
    if (!inHost('yandex.com')) return;
    const cfg = getScriptCfg();

    ncTagResultUnits();
    if (!cfg.kgyandexed) return;

    $$('.serp-item').forEach(item => {
      if (item.getAttribute('yandex-ad-done')) return;
      if ($('.serp-item__ad', item) || $('[class*="advert"]', item) || $('[data-fast-wzrd]', item)) {
        item.setAttribute('yandex-ad-done', '1');
        item.style.display = 'none';
        if (window.__NC_DEBUG) try { dbg('[NetClean] Yandex 广告已隐藏'); } catch (e) {}
      }
    });
  }

  function processXHS() {
    if (!inHost('xiaohongshu.com')) return;
    const cfg = getScriptCfg();
    if (!cfg.xhsclean) return;

    $$('.login-popup-container,.login-container,.sign-container,.login-mask').forEach(el => el.remove());

    $$('section.note-item').forEach(card => {
      if (card.getAttribute('xhs-cleaned')) return;
      if ($('.ad-badge,[class*="sponsor"],[class*="Sponsor"],[class*="promote"],[class*="Promote"]', card)) {
        card.setAttribute('xhs-cleaned', '1');
        card.style.display = 'none';
      }
    });
  }

  function processJuejin() {
    if (!inHost('juejin.cn')) return;
    const cfg = getScriptCfg();
    if (!cfg.juejinclean) return;
    $$('.login-mask,.login-dialog,.auth-modal').forEach(el => el.remove());

    $$('.article-item,.entry-item').forEach(card => {
      if (card.getAttribute('jj-cleaned')) return;
      const adEl = $('[class*="ad"],[class*="Ad"],[class*="sponsor"],[class*="Sponsor"],[class*="promote"],[class*="Promote"]', card);
      const hasLabel = Array.from(card.querySelectorAll('span,a,div')).some(n => {
        const t = (n.textContent || '').trim();
        return t === '广告' || t === '赞助' || t === '推广';
      });
      if (adEl || hasLabel) {
        card.setAttribute('jj-cleaned', '1');
        card.style.display = 'none';
      }
    });
  }

  function processSegmentfault() {
    if (!inHost('segmentfault.com')) return;
    const cfg = getScriptCfg();
    if (!cfg.sfclean) return;
    $$('.login-dialog,.login-mask').forEach(el => el.remove());
    $$('.sf-hl-ad,.article__ad,.ad-box,[class*="sf-ads"],[class*="sfAds"],.aside__ad').forEach(el => el.remove());
  }

  function ncBiliDanmakuShouldHide(text, cfg) {
    if (!cfg || !cfg.biliDanmaku) return false;
    return ncKwListHit(text, ncParseKwList(cfg.biliDanmakuKeywords));
  }
  function ncApplyBiliDanmakuFilter(root) {
    var cfg = getScriptCfg();
    if (!cfg.biliDanmaku) return 0;
    var n = 0;
    try {
      (root || document).querySelectorAll('.bpx-player-dm, .danmaku-item, .bpx-player-row-dm-wrap > div').forEach(function (el) {
        if (el.getAttribute('data-nc-dm-hidden')) return;
        if (ncBiliDanmakuShouldHide(el.textContent || '', cfg)) {
          el.setAttribute('data-nc-dm-hidden', '1');
          el.style.display = 'none';
          n++;
        }
      });
    } catch (e) {}
    return n;
  }
  function ncRestoreBiliDanmaku(root) {
    var n = 0;
    try {
      (root || document).querySelectorAll('[data-nc-dm-hidden]').forEach(function (el) {
        el.removeAttribute('data-nc-dm-hidden');
        el.style.display = '';
        n++;
      });
    } catch (e) {}
    return n;
  }

  function ncZhihuUpvotes(item) {
    try {
      var btn = item.querySelector('.VoteButton--up') || item.querySelector('[aria-label*="赞同"]');
      var t = (btn ? (btn.textContent || '') : '').replace(/\s+/g, '');
      var m = /([\d.]+)\s*(万|w|k|千)?/i.exec(t);
      if (!m) return 0;
      var n = parseFloat(m[1]) || 0;
      var u = (m[2] || '').toLowerCase();
      if (u === '万' || u === 'w') n *= 10000;
      else if (u === 'k' || u === '千') n *= 1000;
      return n;
    } catch (e) { return 0; }
  }
  function ncZhihuIsFolded(item) {
    try {
      if (item.querySelector('.RichContent--collapsed')) return true;
      if (item.querySelector('.ContentItem-expandButton')) return true;
      return /该回答已折叠|已折叠/.test(item.textContent || '');
    } catch (e) { return false; }
  }
  function ncZhihuLowQualityShouldHide(item, cfg) {
    if (!cfg || !cfg.zhihuLowQuality || !item) return false;
    try {
      var author = (item.querySelector('.AuthorInfo-name') || {}).textContent || '';
      var inner = item.querySelector('.RichContent-inner');
      var text = (inner ? inner.textContent : (item.textContent || '')) || '';

      if (ncKwListHit(author + '\n' + text, ncParseKwList(cfg.zhihuLQWhitelist))) return false;
      var len = text.replace(/\s+/g, '').length;
      var up = ncZhihuUpvotes(item);
      var minLen = ncToNum(cfg.zhihuLQMinLen, 30);
      var minUp = ncToNum(cfg.zhihuLQMinUpvotes, 5);
      if (len > 0 && len < minLen && up < minUp) return true;
      if (cfg.zhihuLQHideFolded && ncZhihuIsFolded(item) && up < minUp) return true;
      return false;
    } catch (e) { return false; }
  }
  function ncZhihuLQBar(root, count) {
    try {
      var doc = (root && root.ownerDocument) || document;
      var old = doc.getElementById('nc-zhihu-lq-bar');
      if (old) old.remove();
      if (!count) return;
      var bar = doc.createElement('div');
      bar.id = 'nc-zhihu-lq-bar';
      bar.setAttribute('data-nc-ignore', '1');
      bar.style.cssText = 'margin:8px 0;padding:8px 12px;border:1px solid #e2e8f0;border-radius:8px;background:#f8fafc;color:#475569;font-size:13px;display:flex;justify-content:space-between;align-items:center;gap:12px';
      var span = doc.createElement('span');
      span.textContent = 'NetClean 已隐藏 ' + count + ' 条低质量回答（短回答且低赞，或已折叠且低赞）';
      var btn = doc.createElement('button');
      btn.type = 'button';
      btn.textContent = '恢复显示';
      btn.style.cssText = 'flex:none;padding:4px 12px;border:1px solid #1677ff;background:#fff;color:#1677ff;border-radius:6px;cursor:pointer;font-size:12px';
      btn.addEventListener('click', function () { ncRestoreZhihuLowQuality(root); });
      bar.appendChild(span); bar.appendChild(btn);
      var anchor = (root || doc).querySelector('.QuestionAnswers-answers') || (root || doc).querySelector('.List') || doc.body;
      if (anchor && anchor.prepend) anchor.prepend(bar);
      else if (anchor) anchor.insertBefore(bar, anchor.firstChild);
    } catch (e) {}
  }
  function ncApplyZhihuLowQuality(root) {
    var cfg = getScriptCfg();
    if (!cfg.zhihuLowQuality) return 0;
    var n = 0;
    try {
      (root || document).querySelectorAll('.List-item').forEach(function (item) {
        if (item.getAttribute('data-nc-lq-hidden')) return;
        if (ncZhihuLowQualityShouldHide(item, cfg)) {
          item.setAttribute('data-nc-lq-hidden', '1');
          item.style.display = 'none';
          n++;
        }
      });
    } catch (e) {}
    ncZhihuLQBar(root, (root || document).querySelectorAll('[data-nc-lq-hidden]').length);
    return n;
  }
  function ncRestoreZhihuLowQuality(root) {
    var n = 0;
    try {
      (root || document).querySelectorAll('[data-nc-lq-hidden]').forEach(function (el) {
        el.removeAttribute('data-nc-lq-hidden');
        el.style.display = '';
        n++;
      });
      var bar = ((root && root.ownerDocument) || document).getElementById('nc-zhihu-lq-bar');
      if (bar) bar.remove();
    } catch (e) {}
    return n;
  }

  var NC_WEIBO_SEEN = new Set();
  function ncWeiboNormText(t) {
    return String(t || '').replace(/\s+/g, '').slice(0, 120);
  }
  function ncWeiboIsPromo(item) {
    try {
      if (item.querySelector('.wbpro-feed-ad, [class*="feed-ad"], [data-mark*="ad"]')) return true;
      var nodes = item.querySelectorAll('span, a, i, em');
      for (var i = 0; i < nodes.length; i++) {
        var el = nodes[i];
        var t = (el.textContent || '').trim();
        if ((t === '推广' || t === '广告' || t === '热推') && !(el.children && el.children.length)) return true;
      }
      return false;
    } catch (e) { return false; }
  }

  function ncWeiboTimelinePass(root, itemSel, contentSel) {
    var cfg = getScriptCfg();
    if (!cfg.weiboTimeline) return 0;
    var n = 0;
    try {
      (root || document).querySelectorAll(itemSel).forEach(function (item) {
        if (item.getAttribute('data-nc-wb-hidden')) return;

        if (item.getAttribute('data-nc-wb-seen')) return;
        var hide = false;
        if (cfg.weiboTimelineHidePromo && ncWeiboIsPromo(item)) hide = true;
        if (!hide && cfg.weiboTimelineHideDup) {
          var content = item.querySelector(contentSel);
          var key = ncWeiboNormText(content ? content.textContent : item.textContent);
          if (key) {
            if (NC_WEIBO_SEEN.has(key)) hide = true;
            else { NC_WEIBO_SEEN.add(key); item.setAttribute('data-nc-wb-seen', '1'); }
          }
        }
        if (hide) {
          item.setAttribute('data-nc-wb-hidden', '1');
          item.style.display = 'none';
          n++;
        }
      });
    } catch (e) {}
    return n;
  }
  function ncApplyWeiboTimeline(root) {
    return ncWeiboTimelinePass(root, '.vue-recycle-scroller__item-view', '.wbpro-feed-content');
  }
  function ncApplyWeiboMobileTimeline(root) {
    return ncWeiboTimelinePass(root, '.card', '.weibo-text');
  }
  function ncRestoreWeiboTimeline(root) {
    var n = 0;
    try {
      (root || document).querySelectorAll('[data-nc-wb-hidden]').forEach(function (el) {
        el.removeAttribute('data-nc-wb-hidden');
        el.style.display = '';
        n++;
      });

      (root || document).querySelectorAll('[data-nc-wb-seen]').forEach(function (el) {
        el.removeAttribute('data-nc-wb-seen');
      });
      NC_WEIBO_SEEN.clear();
    } catch (e) {}
    return n;
  }

  const ZHIHU_EXPANDED = new WeakSet();
  const ZHIHU_USER_COLLAPSED = new WeakSet();
  function zhihuAnswerRoot(el) {
    if (!el || !el.closest) return null;
    return el.closest('.RichContent, .AnswerItem, .List-item, .Card.AnswerCard') || null;
  }
  function zhihuHookUserCollapse() {
    if (document._ncZhihuCollapseHook) return;
    document._ncZhihuCollapseHook = true;

    document.addEventListener('click', function (e) {
      const btn = e.target && e.target.closest ? e.target.closest('[data-zop-retract-question]') : null;
      if (!btn) return;
      const root = zhihuAnswerRoot(btn);
      if (root) ZHIHU_USER_COLLAPSED.add(root);
    }, true);
  }
  function zhihuExpandOnce(btn) {
    const txt = (btn.textContent || '').trim();
    if (!txt || txt.indexOf('收起') > -1) return false;
    if (txt.indexOf('展开') === -1 && txt.indexOf('阅读全文') === -1) return false;
    const root = zhihuAnswerRoot(btn) || btn;
    if (ZHIHU_USER_COLLAPSED.has(root) || ZHIHU_EXPANDED.has(root)) return false;
    try { btn.click(); } catch (err) { return false; }

    ZHIHU_EXPANDED.add(root);
    return true;
  }

  function processZhihu() {
    if (!inHost('zhihu.com')) return;
    const cfg = getScriptCfg();

    if (inHref('link.zhihu.com/?target=')) {
      const linkP = $('p.link');
      if (linkP) { location.replace(linkP.textContent.trim()); return; }
    }

    if (cfg.zhihuLowQuality) ncApplyZhihuLowQuality();

    if (!cfg.kgzhihued) return;

    zhihuHookUserCollapse();

    $$('.signFlowModal-container,.Modal-wrapper').forEach(el => {
      const closeBtn = $('.Button.Modal-closeButton.Button--plain', el) || $('.Modal-closeButton', el);
      if (closeBtn) closeBtn.click();
      else el.remove();
    });

    $$('.MobileAppHeader-link,.OpenInAppButton,.app-download-btn').forEach(el => el.remove());

    $$('.Button.Button--primary.Button--blue').forEach(btn => {
      if (/立即登录|注册/.test(btn.textContent || '')) {
        if (btn.parentElement) btn.parentElement.style.display = 'none';
      }
    });

    if (ncContentBlock(cfg)) {
      $$('.KfeCollection-PcCollegeCard,.KfeCollection-AnswerListCard').forEach(el => {
        el.style.opacity = '0.3';
        el.title = '盐选内容（可在控制面板关闭此效果）';
      });
    }

    if (inHref('zhihu.com/signin?')) {
      location.replace('https://www.zhihu.com/explore');
    }

    if (inHref('zhihu.com/question')) {
      $$('.Button.ContentItem-expandButton').forEach(zhihuExpandOnce);
    }

    if (ncContentBlock(cfg)) {
      if (inHref('zhihu.com/question')) {
        $$('.List-item').forEach(item => {
          if (item.getAttribute('zkdx')) return;
          item.setAttribute('zkdx', '1');
          const inner = $('.RichContent-inner', item);
          const author = $('.AuthorInfo-name', item);
          let text = (inner?.textContent || '') + (author?.textContent || '');
          if (_kwHit(text)) { item.remove(); return; }
        });
      }
      if (inHref('zhihu.com/search?')) {
        $$('.List .Card.SearchResult-Card').forEach(card => {
          const text = $('.Highlight', card)?.textContent || '';
          if (_kwHit(text)) { card.remove(); return; }
        });
      }
    }
  }

  function processBilibili() {
    if (!inHost('bilibili.com')) return;
    const cfg = getScriptCfg();

    if (cfg.kgbiliLogin) {
      $$('.bili-mini-login,.login-tip,.bili-header__login-panel,.login-popup').forEach(el => {
        el.style.display = 'none';
      });

      const loginMask = $('.bpx-player-video-wrap .bpx-player-login-mask');
      if (loginMask) loginMask.remove();

      $$('.bpx-player-login-tip,.bpx-player-ending-login').forEach(el => el.remove());
    }

    if (cfg.biliDanmaku && (inHref('bilibili.com/video/') || inHref('bilibili.com/bangumi/'))) {
      ncApplyBiliDanmakuFilter(document);
    }

    if (cfg.biliComments) ncBiliInitComments();

    if (!cfg.kgbilied) return;

    $$('.minimize-btn.pointer.bg-contain').forEach(btn => {
      btn.style.display = 'none';
      const haruna = $('.haruna-ctnr.none-select');
      if (haruna) haruna.style.display = 'none';
    });

    $$('.bili-video-card').forEach(card => {
      const link = $('a', card);
      if (link && (link.href.includes('cm.bilibili.com/cm/api/fees') || link.href.includes('cm.bilibili.com'))) {
        card.style.display = 'none';
      }
      if (card.querySelector('.bili-video-card__info--ad')) card.style.display = 'none';
    });

    $$('.vcd-ad-container,.video-page-special-card,.ad-report.video-card-ad-small').forEach(el => {
      el.remove();
    });

    $$('.floor-single-card[data-loc-id],.banner-card').forEach(el => el.remove());

    $$('.bili-live-card__info--ad,.pop-live-small-mode').forEach(el => el.remove());

    if (inHref('bilibili.com/video/')) {
      $$('#right-bottom-banner,.video-page-special-card,.ad-con').forEach(el => el.remove());
      $$('.bpx-player-ending-activity').forEach(el => { el.style.display = 'none'; });
    }

    if (inHref('search.bilibili.com/') && ncContentBlock(cfg)) {
      $$('.video-list-item > .bili-video-card').forEach(card => {
        const text = card.textContent || '';
        if (_kwHit(text)) { card.style.display = 'none'; return; }
      });
    }

    if (inHref('bilibili.com/video/') && ncContentBlock(cfg)) {
      $$('.comment-list .list-item.reply-wrap,.reply-item').forEach(item => {
        const text = ($('p.text', item)?.textContent || $('.reply-content', item)?.textContent || '').replace(/\s+/g, '');
        if (_kwHit(text)) { item.remove(); return; }
      });
    }
  }

  var ncBiliCommentsState = { bvid: '', loaded: false, sort: 2, nextOffset: '', loading: false, done: false, aid: 0 };
  function ncBiliCurrentBvid() {
    var m = location.pathname.match(/\/video\/(BV[0-9A-Za-z]+)/);
    return m ? m[1] : '';
  }

  function ncBiliWbiSign(params) {
    return new Promise(function (resolve, reject) {
      var id = 'nc' + Date.now() + Math.floor(Math.random() * 1e6);
      var done = false;
      var finish = function (fn, arg) { if (done) return; done = true; window.removeEventListener('message', onMsg); fn(arg); };
      var onMsg = function (ev) {
        var d = ev && ev.data;
        if (!d || d.id !== id) return;
        if (d.__ncBili === 'sign-ok') finish(resolve, d.qs); else if (d.__ncBili === 'sign-err') finish(reject, new Error('sign failed'));
      };
      window.addEventListener('message', onMsg);
      window.postMessage({ __ncBili: 'sign', id: id, params: params }, '*');
      setTimeout(function () { finish(reject, new Error('sign timeout')); }, 8000);
    });
  }

  function ncBiliApi(path, params) {
    return ncBiliWbiSign(params).then(function (qs) {
      return fetch('https://api.bilibili.com' + path + '?' + qs, { credentials: 'include' });
    }).then(function (res) { return res.json(); });
  }
  function ncBiliSubItem(s) {
    var sm = (s && s.member) || {};
    var sc = (s && s.content) || {};
    return '<div class="nc-bili-cmt-subitem"><b>' + escHtml(sm.uname || '') + '</b>：' + escHtml(sc.message || '') + '</div>';
  }
  function ncBiliCommentTime(ctime) {
    var d = new Date((ctime || 0) * 1000);
    if (isNaN(d.getTime())) return '';
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }
  function ncBiliCommentItem(r) {
    var mem = (r && r.member) || {};
    var c = (r && r.content) || {};
    var vip = mem.vip && mem.vip.vipStatus === 1;
    var avatar = escHtml(mem.avatar || '');
    var like = (r && r.like) ? '👍 ' + r.like : '';
    var sub = '';
    var subs = (r && r.replies) || [];
    if (subs.length) {
      sub = '<div class="nc-bili-cmt-sub">' + subs.slice(0, 3).map(ncBiliSubItem).join('') + '</div>';
    }
    var more = (r && r.rcount > 3) ? '<button class="nc-bili-cmt-more" data-rpid="' + (r.rpid || '') + '">展开全部 ' + r.rcount + ' 条回复</button>' : '';
    var pics = '';
    if (Array.isArray(c.pictures) && c.pictures.length) {
      pics = '<div class="nc-bili-cmt-pics">' + c.pictures.slice(0, 6).map(function (p) {
        var src = escHtml((p && (p.img_src || p.img)) || '');
        return src ? '<img src="' + src + '" loading="lazy" alt="">' : '';
      }).join('') + '</div>';
    }
    return '<div class="nc-bili-cmt-item"><div class="nc-bili-cmt-face">' + (avatar ? '<img src="' + avatar + '" loading="lazy" alt="">' : '') + '</div>' +
      '<div class="nc-bili-cmt-body"><div><span class="nc-bili-cmt-name' + (vip ? ' nc-bili-cmt-vip' : '') + '">' + escHtml(mem.uname || 'UP主') + '</span>' +
      '<span class="nc-bili-cmt-time">' + ncBiliCommentTime(r && r.ctime) + '</span></div>' +
      '<div class="nc-bili-cmt-text">' + escHtml(c.message || '') + '</div>' + pics + sub + more +
      (like ? '<div class="nc-bili-cmt-actions">' + escHtml(like) + '</div>' : '') + '</div></div>';
  }
  function ncBiliCommentsContainer() {
    var host = $('#comment') || $('.comment-container') || $('#commentapp');
    if (!host || !host.parentNode) return null;
    var box = document.getElementById('nc-bili-comments');
    if (box) return box;
    box = document.createElement('div');
    box.id = 'nc-bili-comments';
    box.className = 'nc-bili-comments';
    box.innerHTML = '<div class="nc-bili-cmt-head2"><span class="nc-bili-cmt-title">评论</span>' +
      '<span class="nc-bili-cmt-sort"><button data-sort="2" class="on">最热</button><button data-sort="0">最新</button></span>' +
      '<span class="nc-bili-cmt-note">未登录只读 · NetClean 加载</span></div>' +
      '<div class="nc-bili-cmt-list"></div>' +
      '<div class="nc-bili-cmt-status">加载中…</div>';
    host.parentNode.insertBefore(box, host);
    return box;
  }
  function ncBiliLoadComments(reset) {
    var st = ncBiliCommentsState;
    if (st.loading || (st.done && !reset)) return;
    var box = document.getElementById('nc-bili-comments');
    if (!box) return;
    var list = box.querySelector('.nc-bili-cmt-list');
    var status = box.querySelector('.nc-bili-cmt-status');
    if (reset) { st.nextOffset = ''; st.done = false; list.innerHTML = ''; }
    st.loading = true;
    if (status) status.textContent = '加载中…';
    var params = { type: 1, oid: st.aid, mode: st.sort, ps: 20 };
    if (st.nextOffset) params.pagination_str = st.nextOffset;
    ncBiliApi('/x/v2/reply/wbi/main', params).then(function (json) {
      st.loading = false;
      if (!json || json.code !== 0 || !json.data) {
        var code = json && json.code;
        var msg = '评论加载失败，稍后再试';
        if (code === 12061) msg = 'UP 主已关闭评论区';
        else if (code === -352) msg = 'B站限流了（-352），稍后再试';
        else if (code === -404) msg = '视频不存在或已删除';
        if (status) status.textContent = msg + '（' + (code == null ? '?' : code) + '）';
        return;
      }
      var d = json.data;
      var replies = d.replies || [];
      if (d.top_replies && d.top_replies.length && !st.nextOffset) {
        var topIds = {};
        replies.forEach(function (r) { if (r) topIds[r.rpid] = 1; });
        replies = d.top_replies.filter(function (r) { return r && !topIds[r.rpid]; }).concat(replies);
      }
      if (!replies.length && !st.nextOffset) { if (status) status.textContent = '暂无评论'; st.done = true; return; }
      list.insertAdjacentHTML('beforeend', replies.map(ncBiliCommentItem).join(''));
      var next = d.cursor && d.cursor.pagination_reply && d.cursor.pagination_reply.next_offset;
      st.nextOffset = next || '';
      if (!next || !replies.length) { st.done = true; if (status) status.textContent = '已加载全部评论'; }
      else if (status) status.textContent = '下滑加载更多';
    }).catch(function () {
      st.loading = false;
      if (status) status.innerHTML = '评论加载失败，请刷新页面后重试 <button class="nc-bili-cmt-retry">重试</button>';
      var btn = box.querySelector('.nc-bili-cmt-retry');
      if (btn) btn.addEventListener('click', function () { ncBiliLoadComments(true); });
    });
  }
  function ncBiliLoadSubReplies(rpid, btn) {
    var st = ncBiliCommentsState;
    var params = { type: 1, oid: st.aid, root: rpid, pn: 1, ps: 10 };
    btn.disabled = true; btn.textContent = '加载中…';
    var fail = function () { btn.textContent = '加载失败，点击重试'; btn.disabled = false; };
    ncBiliApi('/x/v2/reply/reply', params).then(function (json) {
      if (!json || json.code !== 0 || !json.data || !json.data.replies) { fail(); return; }
      var html = json.data.replies.map(ncBiliSubItem).join('');
      var wrap = btn.previousElementSibling;
      if (wrap && wrap.classList.contains('nc-bili-cmt-sub')) wrap.innerHTML = html; else btn.insertAdjacentHTML('beforebegin', '<div class="nc-bili-cmt-sub">' + html + '</div>');
      btn.remove();
    }).catch(fail);
  }
  function ncBiliInitComments() {
    try { if (document.cookie.indexOf('DedeUserID') !== -1) return; } catch (e) { return; }
    if (!inHref('bilibili.com/video/')) return;
    var bvid = ncBiliCurrentBvid();
    if (!bvid) return;
    var st = ncBiliCommentsState;
    if (st.bvid === bvid && st.loaded) return;
    if (st.bvid !== bvid) { st.bvid = bvid; st.loaded = false; st.nextOffset = ''; st.done = false; st.aid = 0; }
    var box = ncBiliCommentsContainer();
    if (!box) return;
    st.loaded = true;
    if (!box._ncBiliBound) {
      box._ncBiliBound = true;
      box.querySelectorAll('.nc-bili-cmt-sort button').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var s = Number(btn.getAttribute('data-sort'));
          if (s === st.sort) return;
          st.sort = s;
          box.querySelectorAll('.nc-bili-cmt-sort button').forEach(function (b) { b.classList.toggle('on', b === btn); });
          ncBiliLoadComments(true);
        });
      });
      box.addEventListener('click', function (ev) {
        var t = ev.target;
        if (t && t.classList && t.classList.contains('nc-bili-cmt-more')) ncBiliLoadSubReplies(t.getAttribute('data-rpid'), t);
      });
      window.addEventListener('scroll', function () {
        if (st.loading || st.done) return;
        if (window.innerHeight + window.scrollY > document.body.scrollHeight - 800) ncBiliLoadComments(false);
      }, { passive: true });
    }
    fetch('https://api.bilibili.com/x/web-interface/view?bvid=' + encodeURIComponent(bvid), { credentials: 'include' })
      .then(function (res) { return res.json(); })
      .then(function (json) {
        if (!json || json.code !== 0 || !json.data) { var s2 = box.querySelector('.nc-bili-cmt-status'); if (s2) s2.textContent = '视频信息获取失败'; return; }
        st.aid = json.data.aid;
        ncBiliLoadComments(true);
      })
      .catch(function () { var s3 = box.querySelector('.nc-bili-cmt-status'); if (s3) s3.textContent = '视频信息获取失败'; });
  }

  function installBilibiliPageHooks() {
    if (installBilibiliPageHooks._done) return;
    installBilibiliPageHooks._done = true;
    if (!inHost('bilibili.com')) return;
    var cfg = getScriptCfg();
    var loggedIn = false;
    try { loggedIn = document.cookie.indexOf('DedeUserID') !== -1; } catch (e) { loggedIn = false; }
    var flags = {
      quality: !!cfg.kgbiliQuality, noPause: !!cfg.biliNoPause, homeRefresh: !!cfg.biliHomeRefresh,
      live: !!cfg.biliLiveQuality, comments: !!cfg.biliComments
    };
    if (!flags.quality && !flags.noPause && !flags.homeRefresh && !flags.live && !flags.comments) return;
    var PAYLOAD = `(function () {
  'use strict';
  if (window.__ncBiliPageHooksInstalled) return;
  window.__ncBiliPageHooksInstalled = true;
  var NC_FLAGS = ` + JSON.stringify(flags) + `;
  var NC_LOGGED_IN = ` + (loggedIn ? 'true' : 'false') + `;
  var TARGET_QN = 80;
  var K = [0xd76aa478, 0xe8c7b756, 0x242070db, 0xc1bdceee, 0xf57c0faf, 0x4787c62a, 0xa8304613, 0xfd469501, 0x698098d8, 0x8b44f7af, 0xffff5bb1, 0x895cd7be, 0x6b901122, 0xfd987193, 0xa679438e, 0x49b40821, 0xf61e2562, 0xc040b340, 0x265e5a51, 0xe9b6c7aa, 0xd62f105d, 0x02441453, 0xd8a1e681, 0xe7d3fbc8, 0x21e1cde6, 0xc33707d6, 0xf4d50d87, 0x455a14ed, 0xa9e3e905, 0xfcefa3f8, 0x676f02d9, 0x8d2a4c8a, 0xfffa3942, 0x8771f681, 0x6d9d6122, 0xfde5380c, 0xa4beea44, 0x4bdecfa9, 0xf6bb4b60, 0xbebfbc70, 0x289b7ec6, 0xeaa127fa, 0xd4ef3085, 0x04881d05, 0xd9d4d039, 0xe6db99e5, 0x1fa27cf8, 0xc4ac5665, 0xf4292244, 0x432aff97, 0xab9423a7, 0xfc93a039, 0x655b59c3, 0x8f0ccc92, 0xffeff47d, 0x85845dd1, 0x6fa87e4f, 0xfe2ce6e0, 0xa3014314, 0x4e0811a1, 0xf7537e82, 0xbd3af235, 0x2ad7d2bb, 0xeb86d391];
  var SHIFTS = [7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21];
  function ncBiliMd5(input) {
    function rl(n, c) { return (n << c) | (n >>> (32 - c)); }
    function add(x, y) { return (x + y) >>> 0; }
    var bytes = new TextEncoder().encode(String(input));
    var bitLen = bytes.length * 8;
    var paddedLen = (((bytes.length + 8) >> 6) + 1) * 64;
    var buf = new Uint8Array(paddedLen);
    buf.set(bytes);
    buf[bytes.length] = 0x80;
    var dv = new DataView(buf.buffer);
    dv.setUint32(paddedLen - 8, bitLen >>> 0, true);
    dv.setUint32(paddedLen - 4, Math.floor(bitLen / 4294967296), true);
    var a0 = 0x67452301, b0 = 0xefcdab89, c0 = 0x98badcfe, d0 = 0x10325476;
    for (var off = 0; off < paddedLen; off += 64) {
      var M = [];
      for (var i = 0; i < 16; i++) M.push(dv.getUint32(off + i * 4, true));
      var A = a0, B = b0, C = c0, D = d0;
      for (var j = 0; j < 64; j++) {
        var F, g;
        if (j < 16) { F = (B & C) | (~B & D); g = j; }
        else if (j < 32) { F = (D & B) | (~D & C); g = (5 * j + 1) % 16; }
        else if (j < 48) { F = B ^ C ^ D; g = (3 * j + 5) % 16; }
        else { F = C ^ (B | ~D); g = (7 * j) % 16; }
        var tmp = D; D = C; C = B;
        B = add(B, rl(add(add(A, F), add(K[j], M[g])), SHIFTS[j]));
        A = tmp;
      }
      a0 = add(a0, A); b0 = add(b0, B); c0 = add(c0, C); d0 = add(d0, D);
    }
    function wordHex(n) {
      var s = '';
      for (var i = 0; i < 4; i++) s += ('0' + ((n >>> (i * 8)) & 255).toString(16)).slice(-2);
      return s;
    }
    return wordHex(a0) + wordHex(b0) + wordHex(c0) + wordHex(d0);
  }
  var MIXIN_TABLE = [46, 47, 18, 2, 53, 8, 23, 32, 15, 50, 10, 31, 58, 3, 45, 35, 27, 43, 5, 49, 33, 9, 42, 19, 29, 28, 14, 39, 12, 38, 41, 13, 37, 48, 7, 16, 24, 55, 40, 61, 26, 17, 0, 1, 60, 51, 30, 4, 22, 25, 54, 21, 56, 59, 6, 63, 57, 62, 11, 36, 20, 34, 44, 52];
  var mixinKey = null, mixinKeyTs = 0, mixinKeyPromise = null;
  function getMixinKey() {
    if (mixinKey && Date.now() - mixinKeyTs < 3600e3) return Promise.resolve(mixinKey);
    if (mixinKeyPromise) return mixinKeyPromise;
    mixinKeyPromise = fetch('https://api.bilibili.com/x/web-interface/nav', { credentials: 'include' })
      .then(function (res) { return res.json(); })
      .then(function (navJson) {
        var wbiImg = (navJson && navJson.data && navJson.data.wbi_img) || null;
        if (!wbiImg || !wbiImg.img_url || !wbiImg.sub_url) return null;
        var imgKey = wbiImg.img_url.slice(wbiImg.img_url.lastIndexOf('/') + 1, wbiImg.img_url.lastIndexOf('.'));
        var subKey = wbiImg.sub_url.slice(wbiImg.sub_url.lastIndexOf('/') + 1, wbiImg.sub_url.lastIndexOf('.'));
        var originKey = imgKey + subKey;
        if (originKey.length < 64) return null;
        mixinKey = MIXIN_TABLE.map(function (n) { return originKey[n]; }).join('').slice(0, 32);
        mixinKeyTs = Date.now();
        return mixinKey;
      })
      .catch(function () { return null; })
      .then(function (k) { mixinKeyPromise = null; return k; });
    return mixinKeyPromise;
  }
  function signQuery(params) {
    return getMixinKey().then(function (key) {
      if (!key) throw new Error('no mixin key');
      var p = {};
      for (var k in params) p[k] = params[k];
      delete p.w_rid;
      p.wts = Math.round(Date.now() / 1000);
      var query = Object.keys(p).sort().map(function (key2) {
        return encodeURIComponent(key2) + '=' + encodeURIComponent(String(p[key2]).replace(/[!'()*]/g, ''));
      }).join('&');
      return query + '&w_rid=' + ncBiliMd5(query + key);
    });
  }
  function isPlayerV2(url) { return !!url && (url.indexOf('/x/player/wbi/v2') !== -1 || url.indexOf('/x/player/v2') !== -1); }
  function isPlayurl(url) {
    return !!url && (url.indexOf('/x/player/wbi/playurl') !== -1 || url.indexOf('/x/player/playurl') !== -1 || url.indexOf('/pgc/player/web/playurl') !== -1 || url.indexOf('/pgc/player/web/v2/playurl') !== -1);
  }
  function maxDashQn(d) {
    if (d.dash && Array.isArray(d.dash.video) && d.dash.video.length) {
      return Math.max.apply(null, d.dash.video.map(function (v) { return v.id || 0; }));
    }
    if (Array.isArray(d.durl) && d.durl.length && d.quality) return d.quality;
    if (Array.isArray(d.accept_quality) && d.accept_quality.length) return Math.max.apply(null, d.accept_quality);
    return 0;
  }
  function hasPlayable(d) {
    return !!d && (((d.dash && Array.isArray(d.dash.video) && d.dash.video.length) || (Array.isArray(d.durl) && d.durl.length)));
  }
  function normalizePlayurl(json) {
    try {
      if (!json || json.code !== 0 || !json.data) return json;
      var d = json.data;
      d.need_login = 0; d.need_vip = 0; d.isPreview = 0; d.preview = 0;
      if (d.vip_status != null) d.vip_status = 1;
      if (d.vip_type != null && d.vip_type === 0) d.vip_type = 1;
      var maxQn = maxDashQn(d);
      if (maxQn > 0) {
        d.quality = maxQn >= TARGET_QN ? TARGET_QN : maxQn;
        if (Array.isArray(d.accept_quality)) {
          var set = {};
          d.accept_quality.forEach(function (q) { set[q] = 1; });
          set[maxQn] = 1;
          if (maxQn >= TARGET_QN) set[TARGET_QN] = 1;
          d.accept_quality = Object.keys(set).map(Number).sort(function (a, b) { return b - a; });
        } else {
          d.accept_quality = [maxQn, 64, 32, 16].filter(function (v, i, a) { return a.indexOf(v) === i; });
        }
      }
      if (Array.isArray(d.support_formats)) {
        d.support_formats = d.support_formats.map(function (fmt) {
          if (!fmt || typeof fmt !== 'object') return fmt;
          var next = {};
          for (var k in fmt) next[k] = fmt[k];
          if (next.quality != null && maxQn > 0 && next.quality <= maxQn) {
            next.need_login = false; next.need_vip = false; delete next.attribute;
          }
          return next;
        });
      }
      return json;
    } catch (e) { return json; }
  }
  function patchPlayerV2Text(text) {
    try {
      var json = JSON.parse(text);
      if (!json || !json.data) return text;
      var d = json.data;
      if (!d.login_mid) d.login_mid = Math.floor(Math.random() * 1e8) + 1;
      if (d.need_login_subtitle != null) d.need_login_subtitle = false;
      if (!d.level_info) d.level_info = {};
      if (!d.level_info.current_level || d.level_info.current_level < 1) d.level_info.current_level = 6;
      if (Array.isArray(d.accept_quality) && d.accept_quality.length) {
        var set = {};
        d.accept_quality.forEach(function (q) { set[q] = 1; });
        set[TARGET_QN] = 1; set[64] = 1; set[32] = 1; set[16] = 1;
        d.accept_quality = Object.keys(set).map(Number).sort(function (a, b) { return b - a; });
      }
      if (d.quality != null && d.quality < TARGET_QN) d.quality = TARGET_QN;
      if (d.vip_type === 0) d.vip_type = 1;
      if (d.vip_status === 0) d.vip_status = 1;
      return JSON.stringify(json);
    } catch (e) { return text; }
  }
  function reusableJsonResponse(text, baseRes) {
    var status = (baseRes && baseRes.status) || 200;
    var statusText = (baseRes && baseRes.statusText) || 'OK';
    var headers = new Headers((baseRes && baseRes.headers) || { 'content-type': 'application/json; charset=utf-8' });
    if (!headers.has('content-type')) headers.set('content-type', 'application/json; charset=utf-8');
    var res = new Response(text, { status: status, statusText: statusText, headers: headers });
    res.text = function () { return Promise.resolve(text); };
    res.json = function () { return Promise.resolve(JSON.parse(text)); };
    res.clone = function () { return reusableJsonResponse(text, { status: status, statusText: statusText, headers: headers }); };
    return res;
  }
  if (NC_FLAGS.quality && !NC_LOGGED_IN) {
    try {
      Object.defineProperty(window, '__playinfo__', {
        get: function () { return null; },
        set: function () {},
        configurable: true
      });
      var _ssr = document.createElement('script');
      _ssr.textContent = 'window.playurlSSRData = {};';
      document.documentElement.appendChild(_ssr);
      document.documentElement.removeChild(_ssr);
    } catch (e) {}
  }
  var nativeFetch = window.fetch.bind(window);
  function fetchPlayurl(rawUrl, useTryLook) {
    var url;
    try { url = new URL(rawUrl, location.href); } catch (e) { return Promise.reject(e); }
    var params = {};
    url.searchParams.forEach(function (v, k) { if (k !== 'w_rid' && k !== 'wts') params[k] = v; });
    params.qn = String(TARGET_QN);
    if (useTryLook) params.try_look = '1'; else delete params.try_look;
    return signQuery(params).then(function (qs) {
      return nativeFetch(url.origin + url.pathname + '?' + qs, { credentials: 'include', method: 'GET' });
    }).then(function (res) {
      return res.clone().json().catch(function () { return null; }).then(function (json) { return { res: res, json: json }; });
    });
  }
  function unlockPlayurl(rawUrl) {
    return fetchPlayurl(rawUrl, true).then(function (first) {
      var j1 = first.json;
      if (j1 && hasPlayable(j1.data) && maxDashQn(j1.data) >= TARGET_QN) return normalizePlayurl(j1);
      return fetchPlayurl(rawUrl, false).then(function (second) {
        var j2 = second.json;
        var pick = null;
        if (j1 && hasPlayable(j1.data)) pick = j1;
        if (j2 && hasPlayable(j2.data) && (!pick || maxDashQn(j2.data) > maxDashQn(pick.data))) pick = j2;
        return pick ? normalizePlayurl(pick) : null;
      });
    });
  }
  var origFetch = window.fetch;
  if (origFetch) {
    window.fetch = function (input, init) {
      var self = this, args = arguments;
      var rawUrl = typeof input === 'string' ? input : (input && input.url ? input.url : '');
      if (NC_FLAGS.homeRefresh && !NC_LOGGED_IN && rawUrl.indexOf('top/feed/rcmd') !== -1) {
        try { document.cookie = 'buvid3=;expires=Thu, 01 Jan 1970 00:00:01 GMT;domain=.bilibili.com;path=/'; } catch (e) {}
      }
      if (NC_FLAGS.quality && !NC_LOGGED_IN && isPlayerV2(rawUrl)) {
        return origFetch.apply(self, args).then(function (res) {
          return res.clone().text().then(function (text) {
            var patched = patchPlayerV2Text(text);
            if (patched === text) return res;
            return reusableJsonResponse(patched, res);
          }).catch(function () { return res; });
        });
      }
      if (!NC_FLAGS.quality || NC_LOGGED_IN || !isPlayurl(rawUrl)) return origFetch.apply(self, args);
      return unlockPlayurl(rawUrl).then(function (json) {
        if (!json) return origFetch.apply(self, args);
        return reusableJsonResponse(JSON.stringify(json));
      }).catch(function () { return origFetch.apply(self, args); });
    };
  }
  var XHR = window.XMLHttpRequest;
  if (XHR && !XHR.prototype.__ncBiliPageHooksPatched) {
    XHR.prototype.__ncBiliPageHooksPatched = true;
    var origOpen = XHR.prototype.open;
    var origSend = XHR.prototype.send;
    XHR.prototype.open = function (method, url) {
      this.__ncBiliUrl = typeof url === 'string' ? url : (url && url.url ? url.url : '');
      return origOpen.apply(this, arguments);
    };
    XHR.prototype.send = function () {
      var xhr = this;
      var rawUrl = xhr.__ncBiliUrl;
      if (NC_FLAGS.quality && !NC_LOGGED_IN && rawUrl && (isPlayerV2(rawUrl) || isPlayurl(rawUrl))) {
        var patchedOnce = false;
        var applyPatch = function () {
          if (patchedOnce || xhr.readyState !== 4) return;
          patchedOnce = true;
          try {
            var rawValue = xhr.responseType === 'json' ? xhr.response : xhr.responseText;
            var text = typeof rawValue === 'string' ? rawValue : JSON.stringify(rawValue || {});
            if (!text) return;
            var out = text;
            if (isPlayerV2(rawUrl)) out = patchPlayerV2Text(text);
            else if (isPlayurl(rawUrl)) {
              try { out = JSON.stringify(normalizePlayurl(JSON.parse(text))); } catch (e) { out = text; }
            }
            if (out === text) return;
            var asJson = null;
            try { asJson = JSON.parse(out); } catch (e) {}
            var desc = { response: { get: function () { return xhr.responseType === 'json' ? asJson : out; }, configurable: true } };
            if (xhr.responseType !== 'json') desc.responseText = { get: function () { return out; }, configurable: true };
            Object.defineProperties(xhr, desc);
          } catch (e) { try { console.warn('[NetClean] B站 player/v2 响应改写失败（画质解锁未生效）', e); } catch (e2) {} }
        };
        xhr.addEventListener('readystatechange', applyPatch, true);
        xhr.addEventListener('load', applyPatch, true);
      }
      return origSend.apply(this, arguments);
    };
  }
  // —— 2.0.4：WBI 签名桥（供内容世界评论模块调 x/v2/reply/wbi/main 用；只签名，不读 cookie 以外数据）——
  if (NC_FLAGS.comments && !NC_LOGGED_IN) {
    window.addEventListener('message', function (ev) {
      var d = ev && ev.data;
      if (!d || d.__ncBili !== 'sign') return;
      var id = d.id;
      signQuery(d.params || {}).then(function (qs) {
        window.postMessage({ __ncBili: 'sign-ok', id: id, qs: qs }, '*');
      }).catch(function () {
        window.postMessage({ __ncBili: 'sign-err', id: id }, '*');
      });
    });
  }
  // —— 2.0.4：防自动暂停（未登录）——
  //   拦 miniLogin 脚本挂载；getMediaInfo 恒报 absolutePlayTime: 0；pause 只放行 800ms 内有真实操作
  //   （点击/触摸/按键）的调用。播完（ended）不经过 pause 拦截，不会跳回开头重播。
  if (NC_FLAGS.noPause && !NC_LOGGED_IN) {
    var ncLastUserAction = 0;
    var ncMarkAction = function () { ncLastUserAction = Date.now(); };
    window.addEventListener('pointerdown', ncMarkAction, true);
    window.addEventListener('keydown', ncMarkAction, true);
    try {
      var _origAppend = Node.prototype.appendChild;
      Node.prototype.appendChild = function (child) {
        try {
          if (child && child.tagName === 'SCRIPT' && child.src && child.src.indexOf('miniLogin') !== -1) return child;
        } catch (e) {}
        return _origAppend.call(this, child);
      };
    } catch (e) {}
    var ncPauseTries = 0;
    var ncPauseTimer = setInterval(function () {
      ncPauseTries++;
      var p = window.player;
      if (p && typeof p.getMediaInfo === 'function' && !p.__ncBiliNoPause) {
        p.__ncBiliNoPause = true;
        try {
          var _origGetMediaInfo = p.getMediaInfo.bind(p);
          p.getMediaInfo = function () {
            var info = _origGetMediaInfo();
            try { if (info && typeof info === 'object') info.absolutePlayTime = 0; } catch (e) {}
            return info;
          };
        } catch (e) {}
        try {
          var _origPause = p.pause.bind(p);
          p.pause = function () {
            if (Date.now() - ncLastUserAction < 800) return _origPause();
            return undefined;
          };
        } catch (e) {}
        clearInterval(ncPauseTimer);
      } else if (ncPauseTries > 120) {
        clearInterval(ncPauseTimer);
      }
    }, 500);
  }
  // —— 2.0.4：直播最高画质（已登录）——
  //   每秒看 livePlayer：不是最高就切 qualityCandidates[0]；切完 10 秒内不再动（防反复横跳）；
  //   用户手动换过画质后 5 分钟内不再干预；一局内最多干预 3 次；换房间后计数清零。
  if (NC_FLAGS.live && NC_LOGGED_IN) {
    var ncLiveLastQn = 0, ncLiveManualUntil = 0, ncLiveSwitchedAt = 0, ncLiveExpectQn = 0;
    var ncLiveAttempts = 0, ncLiveGiveUp = false, ncLivePath = location.pathname;
    setInterval(function () {
      try {
        var now = Date.now();
        if (location.pathname !== ncLivePath) {
          ncLivePath = location.pathname;
          ncLiveLastQn = ncLiveExpectQn = ncLiveAttempts = 0; ncLiveGiveUp = false; ncLiveManualUntil = 0;
        }
        if (ncLiveGiveUp) return;
        var lp = window.livePlayer;
        if (!lp || typeof lp.getPlayerInfo !== 'function' || typeof lp.switchQuality !== 'function') return;
        var info = lp.getPlayerInfo();
        if (!info || !info.playurl) return;
        var cands = info.qualityCandidates || [];
        if (!cands.length) return;
        var top = cands[0] && cands[0].qn;
        if (!top) return;
        var cur = info.quality;
        if (cur !== ncLiveLastQn) {
          if (ncLiveLastQn !== 0 && cur !== ncLiveExpectQn && now - ncLiveSwitchedAt > 10000) ncLiveManualUntil = now + 300000;
          ncLiveLastQn = cur;
        }
        if (now < ncLiveManualUntil) return;
        if (cur === top) return;
        if (now - ncLiveSwitchedAt < 10000) return;
        lp.switchQuality(top);
        ncLiveSwitchedAt = now;
        ncLiveExpectQn = top;
        ncLiveLastQn = top;
        ncLiveAttempts++;
        if (ncLiveAttempts >= 3) ncLiveGiveUp = true;
      } catch (e) {}
    }, 1000);
  }
})();`;
    try {
      var s = document.createElement('script');
      s.textContent = PAYLOAD;
      var root = document.documentElement || document.head || document.body;
      if (!root) return;
      root.appendChild(s);
      if (s.parentNode) s.parentNode.removeChild(s);
    } catch (e) { dbg('[NetClean] B站页面 hook 注入失败', e); }
  }

  function processDouban() {
    if (!inHost('douban.com')) return;
    const cfg = getScriptCfg();
    if (!cfg.kgdoubaned) return;

    $$('.login-pop,.TalionNav-static,.account-login').forEach(el => {
      el.style.display = 'none';
      const mask = $('.mask,.ui-dialog-mask');
      if (mask) mask.remove();
    });

    if (inHref('search.douban.com/movie/subject_search?') && ncContentBlock(cfg)) {
      $$('.root .item-root').forEach(item => {
        const text = $('.title', item)?.textContent || '';
        if (_kwHit(text)) { item.remove(); return; }
      });
    }

    if (inHref('www.douban.com/search?') && ncContentBlock(cfg)) {
      $$('.result-list .result').forEach(item => {
        const text = $('h3', item)?.textContent || '';
        if (_kwHit(text)) { item.remove(); return; }
      });
    }

    if (inHref('douban.com/group/') && ncContentBlock(cfg)) {
      $$('table.olt tr').forEach(row => {
        const text = (row.textContent || '').replace(/\s+/g, '');
        if (_kwHit(text)) { row.remove(); return; }
      });
      $$('ul.topic-reply li').forEach(li => {
        const text = (li.textContent || '').replace(/\s+/g, '');
        if (_kwHit(text)) { li.remove(); return; }
      });
    }
  }

  function processWeibo() {
    if (!inHost('weibo.com') && !inHost('weibo.cn')) return;
    const cfg = getScriptCfg();

    if (inHost('weibo.cn')) {
      if (cfg.weiboTimeline) ncApplyWeiboMobileTimeline();
      if (ncContentBlock(cfg)) {
        $$('.card').forEach(function (item) {
          if (item.getAttribute('data-nc-wb-hidden')) return;
          var t = item.querySelector('.weibo-text');
          if (_kwHit(t ? t.textContent : item.textContent)) {
            item.setAttribute('data-nc-wb-hidden', '1');
            item.style.display = 'none';
          }
        });
      }
      return;
    }

    if (cfg.weiboTimeline) ncApplyWeiboTimeline();
    if (!ncContentBlock(cfg) && !cfg.kgweibomv) return;

    $$('.vue-recycle-scroller__item-view').forEach(item => {
      const content = $('.wbpro-feed-content', item);
      const text = content?.textContent || '';

      if (_kwHit(text)) { item.remove(); return; }

      if (cfg.kgweibomv) {
        const video = $('.wbpv-tech', item);
        if (video?.src && !video.getAttribute('data_zt')) {
          video.setAttribute('data_zt', '0');
          const lastA = content?.querySelector('div:first-child a:last-child');
          if (lastA) {
            const dl = document.createElement('a');
            dl.textContent = '📥 下载视频';
            dl.href = video.src;
            dl.target = '_blank';
            dl.style.cssText = 'color:#009688;margin-left:12px;font-size:13px;text-decoration:none';
            lastA.insertAdjacentElement('afterend', dl);
          }
        }
      }
    });

    if (cfg.kgweibomv && inHref('weibo.com/tv/show/')) {
      const tech = $('.wbpv-tech');
      if (tech?.src && !tech.getAttribute('data_zt')) {
        tech.setAttribute('data_zt', '0');
        const optBox = $('.woo-box-flex.woo-box-alignCenter');
        if (optBox) {
          const div = document.createElement('div');
          div.className = 'woo-box-flex woo-box-alignCenter Detail_opt_2w8oi';

          div.innerHTML = '<i class="star-font star-font--retweet"></i>';
          const dlLink = document.createElement('a');
          dlLink.className = 'star-f12';
          dlLink.style.color = '#009688';
          dlLink.href = tech.src;
          dlLink.textContent = '📥 下载';
          div.appendChild(dlLink);
          optBox.prepend(div);
        }
      }
    }
  }

  function processYoutube() {
    if (!inHost('youtube.com')) return;
    const cfg = getScriptCfg();

    if (cfg.kgyoued) {

      if (!processYoutube._skipStarted) {
        processYoutube._skipStarted = true;
        let skipTimer = null;
        let fastPoll = false;
        const trySkip = () => {
          if (!inHost('youtube.com')) { clearInterval(skipTimer); skipTimer = null; return; }
          if (isPaused()) return;
          const skipBtn = document.querySelector('.ytp-ad-skip-button,.ytp-ad-skip-button-modern');
          if (skipBtn) { skipBtn.click(); ncBumpStats(1, 'video'); return true; }
          const overlayClose = document.querySelector('.ytp-ad-overlay-close-button');
          if (overlayClose) { overlayClose.click(); ncBumpStats(1, 'video'); return true; }

          const hasAd = document.querySelector('.ytp-ad-player-overlay,.ytp-ad-image-overlay');
          if (hasAd && !fastPoll) {
            fastPoll = true;
            clearInterval(skipTimer);
            skipTimer = setInterval(trySkip, 200);
          } else if (!hasAd && fastPoll) {
            fastPoll = false;
            clearInterval(skipTimer);
            skipTimer = setInterval(trySkip, 1500);
          }

          const adVideo = document.querySelector('.video-stream.html5-main-video[src*="googlevideo.com"]');
          if (adVideo && document.querySelector('.ytp-ad-player-overlay')) {
            adVideo.playbackRate = 16;
          }
          return !!hasAd;
        };
        skipTimer = setInterval(trySkip, 500);
        trySkip();

        const stopSkip = () => { if (skipTimer) { clearInterval(skipTimer); skipTimer = null; } };
        window.addEventListener('pagehide', stopSkip, { once: true });
      }

      $$('#player-ads,#sparkles-container,#masthead-ad,ytd-compact-promoted-item-renderer,ytd-video-masthead-ad-v3-renderer,ytd-display-ad-renderer').forEach(el => el.remove());
    }

    if (ncContentBlock(cfg)) {

      $$('ytd-rich-item-renderer,ytd-video-renderer,ytd-compact-video-renderer').forEach(item => {
        if (item.getAttribute('yt-filtered')) return;
        item.setAttribute('yt-filtered', '1');
        const text = (item.textContent || '').replace(/\s+/g, '');
        if (_kwHit(text)) { item.remove(); return; }
      });
      $$('ytd-comment-thread-renderer').forEach(item => {
        if (item.getAttribute('yt-filtered')) return;
        item.setAttribute('yt-filtered', '1');
        const text = (item.textContent || '').replace(/\s+/g, '');
        if (_kwHit(text)) { item.remove(); return; }
      });
    }
  }

  function processTwitter() {
    if (!inHost('twitter.com') && !inHost('x.com')) return;
    const cfg = getScriptCfg();

    $$('article').forEach(article => {
      if (article.getAttribute('d-twitter')) return;
      article.setAttribute('d-twitter', '1');

      if (cfg.kgtwied) {
        const spans = $$('span', article);
        for (const s of spans) {
          if (/^(推荐|推广|Promoted|Ad)$/.test(s.textContent)) {
            article.style.display = 'none'; return;
          }
        }
      }

      if (cfg.kgtwimv) {
        const videos = $$('video', article);
        if (videos.length && !article.getAttribute('d-vurl')) {
          article.setAttribute('d-vurl', '1');
          const links = $$('a[href*="status"]', article);
          for (const link of links) {
            const m = link.href.match(/status\/(\d+)/);
            if (!m) continue;
            const videoUrl = 'https://twitter.com/i/status/' + m[1];
            const group = article.querySelector('div[role="group"][id^="id"]');
            if (group && !group.getAttribute('downdown')) {
              group.setAttribute('downdown', '1');
              const dlDiv = document.createElement('div');
              dlDiv.setAttribute('downdown', '1');
              dlDiv.style.cssText = 'margin:8px 0';
              dlDiv.innerHTML = `
                <a data-url="${videoUrl}" style="color:#009688;font-size:12px;text-decoration:none;cursor:pointer">📥 下载视频</a>`;
              group.parentElement.insertBefore(dlDiv, group);
              dlDiv.querySelector('a').addEventListener('click', function() {
                openVideoDownloader(videoUrl);
              });
            }
          }
        }
      }
    });
  }

  function ncCsdnClickOnce(el) {
    if (!el || el.getAttribute('data-nc-opened') === '1') return;
    el.setAttribute('data-nc-opened', '1');
    try { el.click(); } catch (e) {}
  }

  function ncUserTyping() {
    try {
      const ae = document.activeElement;
      if (!ae) return false;
      if (ae.isContentEditable) return true;
      const tag = ae.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
      if (ae.closest && ae.closest('.toolbar-search')) return true;
      const ts = document.querySelector('.toolbar-search');
      if (ts && ts.querySelector('input:focus')) return true;
    } catch (e) {}
    return false;
  }

  let _csdnExpandUrl = '';
  let _csdnExpandAt = 0;
  let _csdnLastRun = 0;
  function ncCsdnExpandNow() {
    if (ncUserTyping()) return;
    $$('.hide-preCode-bt,.btn_mod,.btn_comment_readmore,.hide-article-box .btn-readmore,.readall_box .btn-readmore').forEach(ncCsdnClickOnce);
    $$('#article_content,.article_content,.blog-content-box').forEach(el => {
      if (el.style.overflow !== 'auto') el.style.overflow = 'auto';
      if (el.style.height !== 'auto') el.style.height = 'auto';
      if (el.style.maxHeight !== 'none') el.style.maxHeight = 'none';
    });
  }

  function processCSDN() {
    if (!inHost('csdn.net')) return;

    const _now = Date.now();
    if (_now - _csdnLastRun < 200) return;
    _csdnLastRun = _now;
    const cfg = getScriptCfg();

    if (cfg.csdnAd === true) {

      const _adEls = $$('.wwads-cn.wwads-vertical,.ad_fullWidth,#kp_box_blog_up,#kp_box_www_swiper,#blogExtensionBox,.recommend-ad-box,.csdn-toolbar-ad,.csdn-ads');
      const _ifrEls = $$('iframe[src*="kunpeng-sc.csdn"]');
      const _ovlEls = $$('.passport-login-container,.weixin-shadowbox.wap-shadowbox');
      NC_CSDN_DIAG.ads = _adEls.length; NC_CSDN_DIAG.iframes = _ifrEls.length; NC_CSDN_DIAG.overlays = _ovlEls.length;
      NC_CSDN_DIAG.runs++; NC_CSDN_DIAG.lastAt = Date.now();
      _adEls.forEach(ncHideEl);
      _ifrEls.forEach(ncHideEl);
      _ovlEls.forEach(ncHideEl);
    }

    if (cfg.csdnExpand === true) {

      const now = Date.now();
      if (now - _csdnExpandAt > 400) {
        _csdnExpandAt = now;
        ncCsdnExpandNow();
      }

      if (_csdnExpandUrl !== location.href) {
        _csdnExpandUrl = location.href;
        _csdnExpandAt = 0;
        [400, 1200, 2500].forEach(ms => setTimeout(ncCsdnExpandNow, ms));
      }
    }

    if (cfg.csdnLink === true && inHref('link.csdn.net/?target=')) {
      const loadBtn = $('a.loading-btn');
      if (loadBtn) location.replace(loadBtn.href);
    }

    if (cfg.csdnClean === true && inHref('blog.csdn.net')) {
      const _cleanEls = $$('.blog_container_aside,.aside-box,.recommend-box,.first-recommend-box,.template-box,.csdn-side-toolbar');
      NC_CSDN_DIAG.clean = _cleanEls.length;
      _cleanEls.forEach(ncHideEl);
      const main = $('#mainBox, main, .blog-content-box');
      if (main) {

        if (main.style.margin !== '0 auto') main.style.margin = '0 auto';
        if (main.style.maxWidth !== '860px') main.style.maxWidth = '860px';
        if (main.style.float !== 'none') main.style.float = 'none';
      }
    }

    if (!processCSDN._copyBound) {
      processCSDN._copyBound = true;
      document.addEventListener('copy', function(e) {
        e.stopPropagation();
      }, true);
    }
    $$('pre code, .hljs').forEach(el => {
      el.style.userSelect = 'text';
      el.style.webkitUserSelect = 'text';
    });
  }

  function processWeixin() {
    if (!inHost('mp.weixin.qq.com')) return;
    const cfg = getScriptCfg();
    if (!cfg.kgweixined) return;

    $$('.reward_area,.reward_qrcode_area,.js_promotion_area,.promotion_area').forEach(el => el.remove());

    $$('#js_pc_qr_code,.qr_code_pc_outer,.qr_code_pc_inner').forEach(el => el.remove());

    $$('mp-common-profile,.ad_space,.ad_container,.insert_ad,.js_ad').forEach(el => el.remove());

    $$('.rich_media_area_extra').forEach(el => {
      const links = $$('a', el);
      if (links.length > 0 && !el.querySelector('.rich_media_meta_list')) el.remove();
    });

    if (ncContentBlock(cfg)) {
      $$('.rich_media_content p,.rich_media_content section').forEach(el => {
        const text = (el.textContent || '').replace(/\s+/g, '');
        if (_kwHit(text)) { el.remove(); return; }
      });
    }
  }

  function processYouku() {
    if (!inHost('youku.com')) return;
    const cfg = getScriptCfg();
    if (!cfg.kgyoued) return;

    if (!processYouku._adObserverStarted) {
      processYouku._adObserverStarted = true;

      ncVideoPrerollAdSkip('.ykf-ad-skip-btn,.ad-skip-btn,.ad-skip', '.vip-ad,.skp-layer,.ad-left-bottom,.ad-tips');
    }

    $$('.yk-pc-main-topfocus,.advert,.slide-ad,.banner_pic,.box_hot,.ad-banner').forEach(el => el.remove());

    $$('li[data-spm="ad"]').forEach(el => el.remove());

    if (inHref('/v_show/') || inHref('m.youku.com/video') || inHref('/m/play')) {
      $$('.ad-box,.sidebar-ad,#sideTool,.yk-pc-main-ad,.yk-ad').forEach(el => el.remove());
    }
  }

  function processTencentVideo() {
    if (!inHost('v.qq.com')) return;
    const cfg = getScriptCfg();
    if (!cfg.kgyoued) return;

    if (!processTencentVideo._adObserverStarted) {
      processTencentVideo._adObserverStarted = true;

      ncVideoPrerollAdSkip('.txp_ad_skip,.txp_btn_skip,.ad-tips-skip,.txp_ad_skip_info,.skip-ad', '.ad-tips,.ad-tips-wrap,.video-ad-container,.txp_ad_overlay');
    }

    $$('.ad_item,.ad_banner,.slide_ad,.recommend_ad,.index_advertising,.mod_advertising,.ad_side').forEach(el => el.remove());

    $$('li[data-from="ad"]').forEach(el => el.remove());

    if (inHref('/x/cover/') || inHref('/x/page/') || inHref('/play.html')) {
      $$('.video_ad,.ad_detail,.player_float_ad,.recommend_ad_area,.ad_feedback,.video-ad').forEach(el => el.remove());
    }
  }

  const AUTO_UNFOLD_SITES = [
    { host: 'jianshu.com', hide: ['.collapse-tips'], height: ['.collapse-free-content'], overflow: ['body'] },
    { host: 'zhihu.com', zhihuCss: true },
    { host: 'bilibili.com', hide: ['.opus-read-more'], classRemove: [['.opus-module-content', 'limit'], ['.opus-module-content', 'show-read-text']] }
  ];

  function processAutoUnfold() {
    if (!getScriptCfg().autoUnfold) return;
    const site = AUTO_UNFOLD_SITES.find(s => inHost(s.host));
    if (!site) return;
    if (site.zhihuCss && !document.getElementById('nc-auto-unfold-zhihu')) {
      const st = document.createElement('style');
      st.id = 'nc-auto-unfold-zhihu';
      st.textContent = '.RichContent--unescapable.is-collapsed .RichContent-inner{mask-image:unset!important}.RichContent.is-collapsed{cursor:unset!important}';
      (document.head || document.documentElement).appendChild(st);
    }
    (site.hide || []).forEach(sel => $$(sel).forEach(ncHideEl));
    (site.height || []).forEach(sel => $$(sel).forEach(el => {
      if (el.style.height !== 'auto') el.style.height = 'auto';
      if (el.style.maxHeight !== 'none') el.style.maxHeight = 'none';
      if (el.style.overflow !== 'visible') el.style.overflow = 'visible';
    }));
    (site.overflow || []).forEach(sel => $$(sel).forEach(el => {
      if (el.style.overflow !== 'visible') el.style.overflow = 'visible';
    }));
    (site.classRemove || []).forEach(pair => $$(pair[0]).forEach(el => {
      if (el.classList && el.classList.contains(pair[1])) el.classList.remove(pair[1]);
    }));
  }

  function ncDecodeRedirect(u) {
    try {
      const url = new URL(u);
      const t = url.searchParams.get('target') || url.searchParams.get('url') || url.searchParams.get('to');
      if (!t) return '';
      const d = decodeURIComponent(t);
      return /^https?:\/\//i.test(d) ? d : '';
    } catch (e) { return ''; }
  }

  function processLinkBypass() {
    if (!getScriptCfg().linkBypass) return;
    if (!/^link\./i.test(location.hostname)) return;
    const target = ncDecodeRedirect(location.href);
    if (target && target !== location.href) {
      try { location.replace(target); } catch (e) {}
    }
  }

  let _ldLastRun = 0;
  function processLinuxDo() {
    if (!inHost('linux.do')) return;

    const _now = Date.now();
    if (_now - _ldLastRun < 300) return;
    _ldLastRun = _now;
    const cfg = getScriptCfg();

    if (cfg.ldNewTab) {
      $$('.topic-list-item a.title, .topic-list-item a.raw-topic-link, .topic-list-item a[href^="/t/"]').forEach(function (a) {
        if (!a || a.tagName !== 'A') return;
        if (a.target !== '_blank') a.target = '_blank';
        if (!/noopener/.test(a.rel || '')) a.rel = (a.rel ? a.rel + ' ' : '') + 'noopener';
      });

      if (!document._ncLdTabBound) {
        document._ncLdTabBound = true;
        document.addEventListener('click', function (e) {
          try {
            if (!getScriptCfg().ldNewTab) return;
            if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            const a = e.target && e.target.closest && e.target.closest('.topic-list-item a[href^="/t/"]');
            if (!a) return;
            e.preventDefault();
            e.stopImmediatePropagation();
            window.open(a.href, '_blank', 'noopener');
          } catch (x) {}
        }, true);
      }
    }

    if (cfg.ldFloor) {
      $$('article[id^="post_"], .topic-post').forEach(function (post) {
        if (post.querySelector('.nc-ld-floor')) return;
        const n = post.getAttribute('data-post-number')
          || (post.id && (post.id.match(/^post_(\d+)$/) || [])[1]);
        if (!n) return;
        const badge = document.createElement('span');
        badge.className = 'nc-ld-floor';
        badge.setAttribute('data-nc-ignore', '1');
        badge.textContent = String(n) === '1' ? '楼主' : n + ' 楼';
        badge.title = '第 ' + n + ' 楼';
        badge.style.cssText = 'display:inline-flex;align-items:center;height:18px;padding:0 7px;margin-left:8px;border-radius:9px;background:#eef2f7;color:#57606a;font-size:11px;line-height:18px;vertical-align:middle;';
        const target = post.querySelector('.post-infos, .topic-meta-data, .names') || post;
        target.appendChild(badge);
      });
    }

    const shareBtn = document.getElementById('nc-ld-share');
    if (cfg.ldQuickShare) {
      if (!/^\/t\//.test(location.pathname)) {
        if (shareBtn) shareBtn.style.display = 'none';
        return;
      }
      if (!shareBtn) {
        const btn = document.createElement('button');
        btn.id = 'nc-ld-share';
        btn.type = 'button';
        btn.textContent = '分享';
        btn.setAttribute('data-nc-ignore', '1');
        btn.style.cssText = 'position:fixed;right:18px;bottom:96px;z-index:2147483000;padding:8px 12px;border-radius:20px;border:1px solid #d0d7de;background:#fff;color:#24292f;font-size:13px;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.12)';
        btn.addEventListener('click', function () {
          try {
            const titleEl = document.querySelector('#topic-title h1, .fancy-title, h1[itemprop="name"]');
            const title = titleEl ? (titleEl.textContent || '').trim() : (document.title || '').replace(/\s*-\s*LINUX DO\s*$/, '');
            const catEl = document.querySelector('.topic-category .badge-category__name, .badge-category__name, .badge-category');
            const cat = catEl ? (catEl.textContent || '').trim() : '';
            const tags = $$('.topic-tags .discourse-tag, .discourse-tag').map(function (t) { return (t.textContent || '').trim(); }).filter(Boolean);
            const meta = [cat ? '【' + cat + '】' : '', tags.length ? '【' + tags.join(', ') + '】' : ''].filter(Boolean).join('');
            const text = title + (meta ? '\n' + meta : '') + '\n' + location.href;
            if (typeof ncCopyText === 'function') ncCopyText(text);
            else if (typeof GM_setClipboard === 'function') GM_setClipboard(text, 'text');
            if (typeof zkToast === 'function') zkToast('已复制分享信息', { type: 'ok', dur: 1600 });
          } catch (e) {}
        });
        document.body.appendChild(btn);
      } else {
        shareBtn.style.display = '';
      }
    } else if (shareBtn) {
      shareBtn.style.display = 'none';
    }
  }

  function processOther() {

    if (inHref('www.jianshu.com/p')) {

      $$('[style*="position: fixed"][style*="width"][style*="height"]').forEach(el => {
        if (el.offsetWidth < 400 && el.offsetHeight < 600) el.remove();
      });
    }

    if (inHref('dang.com')) $$('.fixed_s').forEach(el => el.remove());
  }

  function openVideoDownloader(videoUrl) {
    try {
      const cfg = getConfig();
      const vd = cfg.videoDownload || {};
      const defaults = DEFAULT_CONFIG.videoDownload;
      const sites = (vd.sites && vd.sites.length) ? vd.sites : defaults.sites;
      const activeKey = vd.active || (sites[0] && sites[0].key) || defaults.active;
      let site = sites.find(s => s.key === activeKey) || sites[0];
      if (!site || !(site.tpl || site.url)) {

        try { zkToast('还没添加下载站点：到「视频下载」里填一个解析站，或点该页「可用站点清单」看文档', { type: 'warn' }); } catch (e) {}
        return;
      }
      let target = (site.tpl || site.url);
      if (target.indexOf('{url}') >= 0) {
        target = target.replace(/\{url\}/g, encodeURIComponent(videoUrl));
      } else {
        target = target.replace(/\/?$/, '') + (target.indexOf('?') >= 0 ? '&' : '?') + 'url=' + encodeURIComponent(videoUrl);
      }
      GM_setValue('gogoxvideodown', videoUrl);
      window.open(target, '_blank');
    } catch (e) {}
  }

  function processVideoDownloader() {
    const videoUrl = GM_getValue('gogoxvideodown');
    if (!videoUrl) return;

    const cfg = getConfig();
    const defaults = DEFAULT_CONFIG.videoDownload;
    const sites = (cfg.videoDownload && cfg.videoDownload.sites && cfg.videoDownload.sites.length)
      ? cfg.videoDownload.sites : defaults.sites;

    const GENERIC = { input: 'input[type="url"],input[name*="url" i],input[placeholder*="url" i],input', btn: 'button[type="submit"],button' };

    for (const s of sites) {
      let host = '';
      try { host = new URL(s.tpl || s.url || '').host; } catch (e) { continue; }
      if (host && inHost(host)) {
        const sel = GENERIC;
        setTimeout(() => {
          const inp = document.querySelector(sel.input);
          if (inp) {
            inp.value = videoUrl;
            inp.dispatchEvent(new Event('input', { bubbles: true }));
            GM_deleteValue('gogoxvideodown');
            setTimeout(() => {
              const btn = document.querySelector(sel.btn);
              if (btn) btn.click();
            }, 300);
          }
        }, 600);
        break;
      }
    }
  }

  function process52pojie() {
    if (!inHost('www.52pojie.cn')) return;
    if (process52pojie._started) return;
    process52pojie._started = true;
    if (isPaused()) return;
    if (!getScriptCfg().pojieSignIn) return;

    if (location.pathname === '/home.php' && /mod=task/.test(location.search)) return;

    const SIGN_TASK_ID = 2;
    const POLL_TIMEOUT = 6000;
    const selector = `#um a[href^="home.php?mod=task&do=apply&id=${SIGN_TASK_ID}"]`;

    let done = false;
    function trySignIn() {
      try {
        if (done || isPaused() || !getScriptCfg().pojieSignIn) return;
        const link = document.querySelector(selector);
        if (link) { done = true; try { unob(); } catch (e) {} doSignIn(link); }
      } catch(e) {}
    }
    const unob = ncObserve(document.documentElement, function () { trySignIn(); }, { childList: true, subtree: true });
    trySignIn();
    ncTimeout(function () { try { unob(); } catch (e) {} }, POLL_TIMEOUT);

    function doSignIn(link) {
      try {

        const iframe = document.createElement('iframe');
        iframe.style.cssText = 'position:absolute;width:0;height:0;border:0;left:-9999px;';
        iframe.src = link.href;
        iframe.addEventListener('load', () => setTimeout(() => iframe.remove(), 1500), { once: true });
        (document.body || document.documentElement).appendChild(iframe);

        const icon = link.querySelector('.qq_bind');
        if (icon) icon.src = 'https://www.52pojie.cn/static/image/common/wbs.png';
        link.href = 'javascript:void(0);';
        notify('✅ 吾爱破解 每日签到完成');
      } catch(e) {}
    }
  }

  function initYoutubeRotate() {
    if (!inHost('youtube.com')) return;
    if (isPaused()) return;
    const cfg = getScriptCfg();

    if (!cfg.ytpRotate && !cfg.kgyoumv) return;
    if (initYoutubeRotate._init) return;
    initYoutubeRotate._init = true;
    const ytpRotateEnabled = !!cfg.ytpRotate;
    const ytpDownloadEnabled = !!cfg.kgyoumv;

    const CSS_VAR  = "--ytp-r-tf";
    const CLS_VID  = "ytp-rotate-vid";
    const CLS_BTN  = "ytp-rotate-btn";
    const ATTR_KEY = "data-ytp-rotate";
    const STORAGE  = "ytp-rotate-state";

    const SELECTORS = Object.freeze({
      PLAYER: ".html5-video-player",
      VIDEO: ".html5-main-video",
      RIGHT_CONTROLS: ".ytp-right-controls",
      SETTINGS_BTN: ".ytp-settings-button",
      SHORTS_PLAYER_CONTROLS: "ytd-shorts-player-controls",
      SHORTS_RIGHT_CONTROLS: "#right-controls",
      SHORTS_FULLSCREEN: "#fullscreen-button-shape",
      REEL: "ytd-reel-video-renderer",
      CTX_PANEL: ".ytp-contextmenu > .ytp-panel > .ytp-panel-menu",
      CTX_ITEM: "div.ytp-menuitem, a.ytp-menuitem",
      APP_CONTENT: "#content, ytd-app, body",
    });

    const LANG = (navigator.language || "").toLowerCase();
    const T = LANG.includes("zh")
      ? {
          rotate: "顺时针旋转 90° (Alt+Shift+R)",
          cover:  "填充屏幕 (Alt+Shift+F)",
          flipH:  "水平翻转 (Alt+Shift+H)",
          flipV:  "垂直翻转 (Alt+Shift+V)",
          pip:    "画中画",
          toggle: "开/关 旋转插件",
        }
      : {
          rotate: "Rotate 90° (Alt+Shift+R)",
          cover:  "Cover screen (Alt+Shift+F)",
          flipH:  "Flip horizontal (Alt+Shift+H)",
          flipV:  "Flip vertical (Alt+Shift+V)",
          pip:    "Picture in picture",
          toggle: "Toggle ytp-rotate",
        };

    const _SVG_NS = "http://www.w3.org/2000/svg";

    function _svgEl(tag, attrs, children) {
      const el = document.createElementNS(_SVG_NS, tag);
      for (const k in attrs || {}) el.setAttribute(k, attrs[k]);
      for (const c of children || []) {
        el.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
      }
      return el;
    }

    function _iconSvg(inner) {
      return _svgEl("svg", {
        width: "24", height: "24", viewBox: "0 0 24 24", fill: "none",
        stroke: "currentColor", "stroke-width": "2",
        "stroke-linecap": "round", "stroke-linejoin": "round",
      }, inner);
    }

    const SVG = {
      rotate: () => _iconSvg([
        _svgEl("path", { d: "M21 12a9 9 0 1 1-2.64-6.36L21 8" }),
        _svgEl("path", { d: "M21 3v5h-5" }),
      ]),
      cover: () => _iconSvg([
        _svgEl("path", { d: "M15 3h6v6" }),
        _svgEl("path", { d: "M9 21H3v-6" }),
        _svgEl("path", { d: "M21 3l-7 7" }),
        _svgEl("path", { d: "M3 21l7-7" }),
      ]),
      flipH: () => _iconSvg([
        _svgEl("path", { d: "M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3" }),
        _svgEl("path", { d: "M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3" }),
        _svgEl("line", { x1: "12", y1: "2", x2: "12", y2: "22", "stroke-dasharray": "2 3" }),
      ]),
      flipV: () => _iconSvg([
        _svgEl("path", { d: "M3 8V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3" }),
        _svgEl("path", { d: "M3 16v3a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3" }),
        _svgEl("line", { x1: "2", y1: "12", x2: "22", y2: "12", "stroke-dasharray": "2 3" }),
      ]),
      pip: () => _iconSvg([
        _svgEl("rect", { x: "2", y: "4", width: "20", height: "16", rx: "2" }),
        _svgEl("rect", { x: "12", y: "12", width: "8", height: "6", rx: "1", fill: "currentColor", stroke: "none" }),
      ]),
      download: () => _iconSvg([
        _svgEl("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
        _svgEl("polyline", { points: "7 10 12 15 17 10" }),
        _svgEl("line", { x1: "12", y1: "15", x2: "12", y2: "3" }),
      ]),
    };

    const R = { rotate: 0, flipH: false, flipV: false, cover: true, enabled: true };
    try {
      const s = JSON.parse(localStorage.getItem(STORAGE));
      if (s) Object.assign(R, s);
    } catch {  }
    function persist() {
      try { localStorage.setItem(STORAGE, JSON.stringify(R)); } catch {  }
    }

    let _cssDone = false;
    function ensureCSS() {
      if (_cssDone) return;
      _cssDone = true;
      const el = document.createElement("style");
      el.textContent = `
.${CLS_VID} {
  transform: var(${CSS_VAR}, none) !important;
  transform-origin: center center !important;
  transition: transform 0.25s ease !important;
  will-change: transform;
}
.${CLS_BTN} {
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  width: 48px !important;
  height: 48px !important;
  color: #fff !important;
  fill: #fff !important;
  vertical-align: top;
  opacity: 0.9;
  cursor: pointer;
  transition: opacity 0.15s;
}
.${CLS_BTN}:hover { opacity: 1; }
.${CLS_BTN}[aria-pressed="true"] { color: #fc0 !important; fill: #fc0 !important; }
.${CLS_BTN} svg { width: 24px; height: 24px; pointer-events: none; }

.ytp-rotate-shorts-embed-btn {
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  width: 40px !important;
  height: 40px !important;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: #fff !important;
  fill: #fff !important;
  cursor: pointer;
  margin: 0 2px;
  opacity: 0.85;
  vertical-align: middle;
  flex-shrink: 0;
  position: relative;
  z-index: 10;
  pointer-events: auto !important;
  transition: opacity 0.15s, background-color 0.15s;
}
.ytp-rotate-shorts-embed-btn:hover { opacity: 1; background: rgba(255,255,255,0.12); }
.ytp-rotate-shorts-embed-btn[aria-pressed="true"] { opacity: 1; background: rgba(255,255,255,0.2); }
.ytp-rotate-shorts-embed-btn svg { width: 24px !important; height: 24px !important; pointer-events: none; }


.ytp-rotate-shorts-bar {
  position: absolute !important;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  display: flex !important;
  flex-direction: column;
  gap: 4px;
  padding: 6px 4px;
  border-radius: 22px;
  background: rgba(0,0,0,0.45);
  backdrop-filter: blur(6px);
  z-index: 2147483000;
  pointer-events: auto !important;
}
.ytp-rotate-shorts-bar .ytp-rotate-shorts-embed-btn { margin: 0; }

.ytp-rotate-context svg { width: 20px; height: 20px; vertical-align: middle; margin-right: 6px; }
`;
      (document.head || document.documentElement).appendChild(el);
    }

    let _rafPending = false;
    function _apply($video, $player) {
      if (!$video || !$video.isConnected) return;
      if (!R.enabled) { $video.style.setProperty(CSS_VAR, "none"); return; }
      const { rotate, flipH, flipV } = R;
      const isNone = rotate === 0 && !flipH && !flipV;
      if (isNone) { $video.style.setProperty(CSS_VAR, "none"); return; }
      const parts = [`rotate(${rotate * 90}deg)`];

      if (rotate % 2 === 1) parts.push(`scale(${_calcScale($video, $player)})`);
      if (flipH) parts.push(rotate % 2 === 1 ? "rotateX(180deg)" : "rotateY(180deg)");
      if (flipV) parts.push(rotate % 2 === 1 ? "rotateY(180deg)" : "rotateX(180deg)");
      $video.style.setProperty(CSS_VAR, parts.join(" "));
    }
    function _calcScale($video, $player) {
      if (!$player || !$video) return 1;
      const pw = $player.clientWidth, ph = $player.clientHeight;

      const vw = $video.videoWidth || $video.clientWidth;
      const vh = $video.videoHeight || $video.clientHeight;
      if (!vw || !vh || !pw || !ph) return 1;

      const dw = vh, dh = vw;
      if (dw === 0 || dh === 0) return 1;

      return R.cover ? Math.max(pw / dw, ph / dh) : Math.min(pw / dw, ph / dh);
    }
    function requestUpdate($video, $player) {
      if (_rafPending) return;
      _rafPending = true;
      requestAnimationFrame(() => { _rafPending = false; _apply($video, $player); });
    }

    function doRotate($v, $p) { R.rotate = (R.rotate + 1) % 4; persist(); requestUpdate($v, $p); }
    function doCover($v, $p)  { R.cover = !R.cover; persist(); requestUpdate($v, $p); }
    function doFlipH($v, $p)  { R.flipH = !R.flipH; persist(); requestUpdate($v, $p); }
    function doFlipV($v, $p)  { R.flipV = !R.flipV; persist(); requestUpdate($v, $p); }
    function doToggle($v, $p) { R.enabled = !R.enabled; persist(); requestUpdate($v, $p); }
    function doReset($v, $p)  { R.rotate = 0; R.flipH = false; R.flipV = false; R.cover = false; persist(); requestUpdate($v, $p); }

    function _setIcon($el, icon) {
      while ($el.firstChild) $el.removeChild($el.firstChild);
      if (icon instanceof Element) $el.appendChild(icon);
      else if (icon && typeof icon === "string") dbg("[ytp-rotate] _setIcon: 字符串图标不再支持", icon.slice(0, 40));
    }

    function _ytDownloadUrl() {
      try {
        const m = location.pathname.match(/^\/shorts\/([\w-]{6,})/);
        if (m) return location.origin + "/watch?v=" + m[1];
        const e = location.pathname.match(/^\/embed\/([\w-]{6,})/);
        if (e) return location.origin + "/watch?v=" + e[1];
      } catch (err) {  }
      return location.href;
    }
    function _doDownload() {
      openVideoDownloader(_ytDownloadUrl());
    }

    function _cloneSettingsBtn($player) {
      const orig = $player.querySelector(SELECTORS.SETTINGS_BTN);
      if (!orig) return null;
      const btn = orig.cloneNode(true);
      btn.classList.forEach((c) => { if (c.endsWith("-badge") || c === "ytp-settings-button") btn.classList.remove(c); });
      ["aria-controls","aria-haspopup","aria-expanded","aria-pressed","data-tooltip-text","data-tooltip-target-id","data-title-no-tooltip","data-tooltip-title"].forEach((a) => btn.removeAttribute(a));
      btn.className = "ytp-button " + CLS_BTN;
      btn.removeAttribute("style");
      btn.style.display = "";
      btn.style.visibility = "visible";
      return btn;
    }
    function _addNormalButton($player, { icon, title, key, pressed, handler }) {
      const $rc = $player.querySelector(SELECTORS.RIGHT_CONTROLS);
      if (!$rc) return null;
      const $btn = _cloneSettingsBtn($player);
      if (!$btn) return null;
      _setIcon($btn, icon);
      $btn.title = title;
      $btn.setAttribute("aria-label", title);
      $btn.setAttribute("data-rt-key", key || "");
      if (pressed) $btn.setAttribute("aria-pressed", "true");
      $btn.addEventListener("click", handler);
      $rc.insertBefore($btn, $rc.firstElementChild);
      return $btn;
    }
    function setupNormal($player) {
      if ($player.hasAttribute(ATTR_KEY)) return;
      const $v = $player.querySelector(SELECTORS.VIDEO);
      const $rc = $player.querySelector(SELECTORS.RIGHT_CONTROLS);
      const $sb = $player.querySelector(SELECTORS.SETTINGS_BTN);
      if (!$v || !$rc || !$sb) {
        setTimeout(() => { if ($player.isConnected && !$player.hasAttribute(ATTR_KEY)) setupNormal($player); }, 500);
        return;
      }
      const btns = [];
      if (ytpRotateEnabled) {
        btns.push(
          { key: null,    icon: SVG.rotate(), title: T.rotate, handler: () => { doRotate($v, $player); updatePressed($player); } },
          { key: "cover", icon: SVG.cover(),  title: T.cover,  handler: () => { doCover($v, $player);  updatePressed($player); }, pressed: R.cover },
          { key: "flipH", icon: SVG.flipH(),  title: T.flipH,  handler: () => { doFlipH($v, $player);  updatePressed($player); }, pressed: R.flipH },
          { key: "flipV", icon: SVG.flipV(),  title: T.flipV,  handler: () => { doFlipV($v, $player);  updatePressed($player); }, pressed: R.flipV }
        );
      }
      if (ytpDownloadEnabled) {
        btns.push({ key: "download", icon: SVG.download(), title: "下载视频", handler: _doDownload });
      }
      const added = [];
      let allOk = true;
      try {
        for (const cfg of btns) {
          const $btn = _addNormalButton($player, cfg);
          if (!$btn) { allOk = false; break; }
          added.push($btn);
        }
      } catch (err) {
        dbg("[ytp-rotate] setupNormal threw:", err);
        added.forEach(($btn) => { try { $btn.remove(); } catch (e) {} });
        setTimeout(() => { if ($player.isConnected && !$player.hasAttribute(ATTR_KEY)) setupNormal($player); }, 1000);
        return;
      }
      if (!allOk) {
        added.forEach(($btn) => { try { $btn.remove(); } catch (e) {} });
        setTimeout(() => { if ($player.isConnected && !$player.hasAttribute(ATTR_KEY)) setupNormal($player); }, 500);
        return;
      }
      $player.setAttribute(ATTR_KEY, "1");
      if (ytpRotateEnabled) {
        $v.classList.add(CLS_VID);
        setupContextMenu($player, $v);
        if (window.ResizeObserver) { const ro = new ResizeObserver(() => requestUpdate($v, $player)); ro.observe($player); }
        requestUpdate($v, $player);
        const $vContainer = $player.querySelector(".html5-video-container");
        ncObserve($vContainer || $player, function () {
          const newV = $player.querySelector(SELECTORS.VIDEO);
          if (newV && newV !== $v && newV instanceof HTMLVideoElement) {
            $v.classList.remove(CLS_VID);
            newV.classList.add(CLS_VID);
            requestUpdate(newV, $player);
            const rb = btns.find(b => b.key === null);
            const cb = btns.find(b => b.key === "cover");
            const hb = btns.find(b => b.key === "flipH");
            const vb = btns.find(b => b.key === "flipV");
            if (rb) rb.handler = () => { doRotate(newV, $player); updatePressed($player); };
            if (cb) cb.handler = () => { doCover(newV, $player);  updatePressed($player); };
            if (hb) hb.handler = () => { doFlipH(newV, $player);  updatePressed($player); };
            if (vb) vb.handler = () => { doFlipV(newV, $player);  updatePressed($player); };
          }
        }, { childList: true, subtree: true });
      }
    }
    function updatePressed($root, sel) {
      if (!$root) return;
      const scope = sel || "." + CLS_BTN + "[data-rt-key]";
      $root.querySelectorAll(scope).forEach((b) => {
        const k = b.getAttribute("data-rt-key");
        if (k === "_root" || R[k] === undefined) return;
        b.setAttribute("aria-pressed", R[k] ? "true" : "false");
      });
    }

    let _shortsContainerCache = null;
    function _getShortsContainer() {
      if (_shortsContainerCache && document.contains(_shortsContainerCache)) return _shortsContainerCache;
      _shortsContainerCache = (
        document.querySelector("#shorts-container") ||
        document.querySelector("ytd-shorts") ||
        document.querySelector(SELECTORS.REEL) || null
      );
      return _shortsContainerCache;
    }

    function _shortsCtx($reel) {
      if (!$reel || !$reel.isConnected) return null;
      const $p = $reel.querySelector(SELECTORS.PLAYER) || $reel.querySelector("#shorts-player") || null;
      if (!$p) return null;
      const $v = $p.querySelector(SELECTORS.VIDEO) || $p.querySelector("video") || null;
      if (!$v) return null;
      return { $p, $v };
    }

    function _findShortsRightControls($reel) {
      if (!$reel || !$reel.isConnected) return null;

      const HOSTS = [
        SELECTORS.SHORTS_PLAYER_CONTROLS,
        "ytd-reel-player-overlay-renderer",
        "#overlay",
      ];
      const RCS = [
        SELECTORS.SHORTS_RIGHT_CONTROLS,
        "#actions",
        ".shorts-video-actions",
        "#menu",
      ];
      const hit = () => {
        for (const hostSel of HOSTS) {
          const hosts = $reel.querySelectorAll(hostSel);
          for (const host of hosts) {
            for (const rcSel of RCS) {
              const rc = host.querySelector(rcSel);
              if (rc) return rc;
              if (host.shadowRoot) {
                const rc2 = host.shadowRoot.querySelector(rcSel);
                if (rc2) return rc2;
              }
            }
          }
        }

        for (const rcSel of RCS) {
          const rc = $reel.querySelector(rcSel);
          if (rc) return rc;
        }
        return null;
      };

      const native = hit();
      if (native) {

        const stale = $reel.querySelector(".ytp-rotate-shorts-bar");
        if (stale) { try { stale.remove(); } catch (e) {} }
        $reel._ytpNativeMiss = 0;
        return native;
      }

      const mine = $reel.querySelector(".ytp-rotate-shorts-bar");
      if (mine) return mine;
      return null;
    }

    function _createShortsBar($reel) {
      if (!$reel || !$reel.isConnected) return null;
      let bar = $reel.querySelector(".ytp-rotate-shorts-bar");
      if (bar) return bar;
      $reel._ytpNativeMiss = ($reel._ytpNativeMiss || 0) + 1;
      if ($reel._ytpNativeMiss < 3) return null;
      bar = document.createElement("div");
      bar.className = "ytp-rotate-shorts-bar";
      const anchor = $reel.querySelector(SELECTORS.PLAYER) || $reel.querySelector("#shorts-player");
      const host = (anchor && anchor.parentElement) || $reel;

      try {
        const pos = getComputedStyle(host).position;
        if (pos === "static") host.style.position = "relative";
      } catch (e) {  }
      host.appendChild(bar);
      return bar;
    }

    function _embedShortsBtn($controls, before, cfg) {
      if (!$controls) return null;
      const key = cfg.key || "_root";
      const esc = (CSS && CSS.escape) ? CSS.escape(key) : key;
      if ($controls.querySelector('.ytp-rotate-shorts-embed-btn[data-rt-key="' + esc + '"]')) return null;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ytp-rotate-shorts-embed-btn";
      btn.appendChild(cfg.icon);
      btn.title = cfg.title;
      btn.setAttribute("aria-label", cfg.title);
      btn.setAttribute("data-rt-key", key);
      if (cfg.pressed) btn.setAttribute("aria-pressed", "true");

      btn.addEventListener("click", (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        cfg.handler(ev);
      });
      if (before && before.parentNode === $controls) $controls.insertBefore(btn, before);
      else $controls.appendChild(btn);
      return btn;
    }

    function updateShortsPressed($controls) {
      updatePressed($controls, ".ytp-rotate-shorts-embed-btn[data-rt-key]");
    }

    function _ensureShortsButtons($reel) {
      if (!$reel || !$reel.isConnected) return false;
      let $controls = _findShortsRightControls($reel);
      if (!$controls) $controls = _createShortsBar($reel);
      if (!$controls) return false;

      const ctx = _shortsCtx($reel);
      if (ctx && ytpRotateEnabled) {
        if (!ctx.$v.classList.contains(CLS_VID)) ctx.$v.classList.add(CLS_VID);
        requestUpdate(ctx.$v, ctx.$p);
      }

      const $fullscreen = $controls.querySelector(SELECTORS.SHORTS_FULLSCREEN);
      const before = ($fullscreen && $fullscreen.parentNode === $controls) ? $fullscreen : null;

      const live = (act) => () => {
        const c = _shortsCtx($reel);
        if (!c) return;
        act(c.$v, c.$p);
        updateShortsPressed($controls);
      };

      const defs = [];
      if (ytpRotateEnabled) {
        defs.push(
          { key: null,    icon: () => SVG.rotate(), title: T.rotate, handler: live(doRotate) },
          { key: "cover", icon: () => SVG.cover(),  title: T.cover,  handler: live(doCover), pressed: R.cover },
          { key: "flipH", icon: () => SVG.flipH(),  title: T.flipH,  handler: live(doFlipH), pressed: R.flipH },
          { key: "flipV", icon: () => SVG.flipV(),  title: T.flipV,  handler: live(doFlipV), pressed: R.flipV }
        );
      }
      if (ytpDownloadEnabled) {
        defs.push({ key: "download", icon: () => SVG.download(), title: "下载视频", handler: _doDownload });
      }

      let added = 0;
      for (const d of defs) {
        const btn = _embedShortsBtn($controls, before, {
          key: d.key, icon: d.icon(), title: d.title, pressed: d.pressed, handler: d.handler,
        });
        if (btn) added++;
      }

      updateShortsPressed($controls);
      return added > 0 || !!$controls.querySelector(".ytp-rotate-shorts-embed-btn");
    }

    function _ensureShortsResize($reel) {
      if ($reel._ytpRO) return;
      const ctx = _shortsCtx($reel);
      if (!ctx || !window.ResizeObserver) return;
      $reel._ytpRO = new ResizeObserver(() => {
        const c = _shortsCtx($reel);
        if (c) requestUpdate(c.$v, c.$p);
      });
      $reel._ytpRO.observe(ctx.$p);
    }

    const _healReels = new Set();
    let _healerTimer = null;
    let _healIO = null;

    function _healIOEnsure() {
      if (_healIO) return _healIO;
      if (!window.IntersectionObserver) return null;
      _healIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          const reel = en.target;
          try {
            if (!document.contains(reel)) {
              if (reel._ytpRO) { try { reel._ytpRO.disconnect(); } catch (e) {} reel._ytpRO = null; }
              _healReels.delete(reel);
              try { _healIO.unobserve(reel); } catch (e) {}
              return;
            }
            if (en.isIntersecting) _ensureShortsButtons(reel);
          } catch (e) { dbg("[ytp-rotate] heal 异常", e); }
        });
      }, { rootMargin: '200px' });
      return _healIO;
    }
    function _registerHeal($reel) {
      if (_healReels.has($reel)) return; _healReels.add($reel);
      const io = _healIOEnsure();
      if (io) { try { io.observe($reel); } catch (e) {} }
    }
    function _startGlobalHealer() {

      if (window.IntersectionObserver) { try { if (_healIOEnsure()) return; } catch (e) {} }
      _healerTimer = setInterval(() => {
        if (document.hidden) return;
        for (const reel of _healReels) {
          try {
            if (!document.contains(reel)) {
              if (reel._ytpRO) { try { reel._ytpRO.disconnect(); } catch (e) {} reel._ytpRO = null; }
              _healReels.delete(reel);
              continue;
            }
            _ensureShortsButtons(reel);
          } catch (e) { dbg("[ytp-rotate] heal 异常", e); }
        }
      }, 2000);
    }

    function setupShortsReel($reel) {
      const key = ATTR_KEY + "-s";
      const ok = _ensureShortsButtons($reel);

      if (ok && !$reel.hasAttribute(key)) $reel.setAttribute(key, "1");
      if (ytpRotateEnabled) _ensureShortsResize($reel);
      _registerHeal($reel);
    }

    let _menuReady = false;
    let _contextVRef = null;
    let _contextPRef = null;
    function setupContextMenu($player, $v) {
      _contextVRef = $v; _contextPRef = $player;
      if (_menuReady) return;
      document.addEventListener("contextmenu", () => { _injectMenuItems(); }, { once: false });
      _tryInjectMenu();
    }
    function _tryInjectMenu() {
      const panel = document.querySelector(SELECTORS.CTX_PANEL);
      if (!panel || panel.querySelector('[data-ytp-rotate-menu]')) return;
      _menuReady = true;
      const tpl = panel.querySelector(SELECTORS.CTX_ITEM);
      if (!tpl) return;
      _addMenuSep(panel);
      const items = [
        { label: T.rotate, icon: SVG.rotate(), click: () => { if (_contextVRef && _contextPRef) doRotate(_contextVRef, _contextPRef); } },
        { label: T.cover,  icon: SVG.cover(),  click: () => { if (_contextVRef && _contextPRef) doCover(_contextVRef, _contextPRef); } },
        { label: T.flipH,  icon: SVG.flipH(),  click: () => { if (_contextVRef && _contextPRef) doFlipH(_contextVRef, _contextPRef); } },
        { label: T.flipV,  icon: SVG.flipV(),  click: () => { if (_contextVRef && _contextPRef) doFlipV(_contextVRef, _contextPRef); } },
        { label: T.pip,    icon: SVG.pip(),    click: () => {
          if (document.pictureInPictureElement) document.exitPictureInPicture();
          else (_contextVRef || document.querySelector("video"))?.requestPictureInPicture?.();
        }},
        { label: T.toggle, icon: "", click: () => { if (_contextVRef && _contextPRef) doToggle(_contextVRef, _contextPRef); } },
      ];
      for (const item of items) _addMenuItem(panel, tpl, item);
    }
    function _addMenuSep(panel) {
      const sep = document.createElement("div");
      sep.className = "ytp-menuitem";
      sep.setAttribute("role", "menuitem");
      sep.setAttribute("aria-disabled", "true");
      sep.setAttribute("data-ytp-rotate-menu", "");
      sep.style.cssText = "height:1px;margin:4px 8px;background:rgba(255,255,255,0.1);pointer-events:none;";
      const icon = document.createElement("div"); icon.className = "ytp-menuitem-icon";
      const label = document.createElement("div"); label.className = "ytp-menuitem-label";
      const content = document.createElement("div"); content.className = "ytp-menuitem-content";
      sep.appendChild(icon); sep.appendChild(label); sep.appendChild(content);
      panel.appendChild(sep);
    }
    function _addMenuItem(panel, tpl, { label, icon, click }) {
      const el = tpl.cloneNode(true);
      el.setAttribute("data-ytp-rotate-menu", "");
      const $label = el.querySelector(".ytp-menuitem-label");
      const $icon  = el.querySelector(".ytp-menuitem-icon");
      if ($label) $label.textContent = label;
      if ($icon && icon) _setIcon($icon, icon);
      if (click) el.addEventListener("click", click);
      panel.appendChild(el);
    }
    function _injectMenuItems() { setTimeout(_tryInjectMenu, 50); }

    function scanAndSetup() {
      const players = document.querySelectorAll(SELECTORS.PLAYER + ":not([" + ATTR_KEY + "])");
      for (const p of players) {
        if (p.closest(SELECTORS.REEL) || p.closest("#shorts-container, ytd-shorts")) continue;
        setupNormal(p);
      }
      if (location.pathname.startsWith("/shorts/")) {
        const reels = document.querySelectorAll(SELECTORS.REEL + ":not([" + ATTR_KEY + "-s])");
        for (const r of reels) setupShortsReel(r);
      } else {
        const sc = _getShortsContainer();
        if (sc) {
          const reels = sc.querySelectorAll(SELECTORS.REEL + ":not([" + ATTR_KEY + "-s])");
          for (const r of reels) setupShortsReel(r);
        }
      }
    }

    function findActiveVideoCtx() {
      const players = document.querySelectorAll(SELECTORS.PLAYER);
      for (const p of players) {
        if (p.getBoundingClientRect().width === 0) continue;
        const v = p.querySelector(SELECTORS.VIDEO);
        if (v) return { $v: v, $p: p };
      }
      return null;
    }
    if (ytpRotateEnabled) {
      document.addEventListener("keydown", (ev) => {
        if (!ev.altKey || !ev.shiftKey || ev.ctrlKey || ev.metaKey) return;
        if (!getScriptCfg().shortcutYtp) return;
        const ctx = findActiveVideoCtx();
        if (!ctx) return;
        ev.preventDefault();
        const { $v, $p } = ctx;
        switch (ev.code) {
          case "KeyR": doRotate($v, $p); break;
          case "KeyF": doCover($v, $p); break;
          case "KeyH": doFlipH($v, $p); break;
          case "KeyV": doFlipV($v, $p); break;
        }
        if (ev.code === "KeyF" || ev.code === "KeyH" || ev.code === "KeyV") {
          requestAnimationFrame(() => {
            document.querySelectorAll(SELECTORS.PLAYER).forEach((pl) => updatePressed(pl));
          });
        }
      });
    }

    if (ytpRotateEnabled) {
      document.addEventListener("contextmenu", (ev) => {
        const player = ev.target.closest?.(SELECTORS.PLAYER);
        if (player) {
          _contextPRef = player;
          _contextVRef = player.querySelector(SELECTORS.VIDEO);
          _tryInjectMenu();
        }
      }, { passive: true });
    }

    let _scanRaf = false;
    function scheduleScan() {
      if (_scanRaf) return;
      if (typeof document !== "undefined" && document.hidden) return;
      _scanRaf = true;
      requestAnimationFrame(() => { _scanRaf = false; scanAndSetup(); });
    }
    const _obsTarget = document.querySelector("#content") || document.querySelector("ytd-app") || document.body;
    const _unobBodyMO = ncObserve(_obsTarget, scheduleScan, { childList: true, subtree: true });

    document.addEventListener("yt-navigate-finish", () => {
      document.querySelectorAll('[data-ytp-rotate-menu]').forEach((el) => el.remove());
      _menuReady = false;
      _shortsContainerCache = null;
      setTimeout(scanAndSetup, 300);
    });

    if (ytpRotateEnabled) {
      ncInterval(() => {
        if (document.hidden) return;
        try { scanAndSetup(); } catch (e) {}
      }, 5000, 'ytp-rotate-backup-scan');
    }

    function setupShortsScrollWatch() {
      const sc = _getShortsContainer();
      if (!sc) return;
      const dispatchReel = (reel) => {
        if (!reel || reel.nodeType !== Node.ELEMENT_NODE) return;
        setTimeout(() => { try { setupShortsReel(reel); } catch (e) {} }, 50);
      };
      ncObserve(sc, function (mutations) {
        for (const m of mutations) {
          if (m.type === "attributes" && m.attributeName === "selected") {
            if (m.target.hasAttribute && m.target.hasAttribute("selected")) dispatchReel(m.target);
          } else if (m.type === "childList") {
            for (const node of m.addedNodes) {
              if (node.nodeType !== Node.ELEMENT_NODE) continue;
              const isReel = node.matches && node.matches(SELECTORS.REEL);
              if (isReel || (node.querySelectorAll && node.querySelectorAll(SELECTORS.REEL).length)) {
                const reels = isReel ? [node] : Array.from(node.querySelectorAll(SELECTORS.REEL));
                for (const r of reels) dispatchReel(r);
              }
            }
          }
        }
      }, { childList: true, subtree: true, attributes: true, attributeFilter: ["selected"] });
    }

    ensureCSS();

    if (ytpRotateEnabled) _startGlobalHealer();
    setTimeout(() => { scanAndSetup(); setupShortsScrollWatch(); }, 500);
    window.addEventListener("pagehide", () => {

      try { _unobBodyMO(); } catch (e) {}
    }, { once: true });

    dbg("[ytp-rotate] integrated v3.4.3 ready");
  }

  function initHaokanPauseAd() {
    if (!inHost('haokan.baidu.com')) return;
    if (isPaused()) return;
    if (!getScriptCfg().haokanPauseAd) return;
    if (initHaokanPauseAd._init) return;
    initHaokanPauseAd._init = true;

    const AD = '.lianmeng-pause';
    const CLOSE = '.mediago-pause-close';

    const style = document.createElement('style');
    style.textContent = AD + '{display:none!important}';
    (document.documentElement || document.head || document.body).appendChild(style);

    function closeAd() {
      const ads = document.querySelectorAll(AD);
      if (!ads.length) return;
      ads.forEach(ad => {
        if (!ad.classList.contains('lianmeng-pause-show')) return;
        const btn = ad.querySelector(CLOSE);
        if (btn) { try { btn.click(); } catch (e) {} }

        ad.classList.remove('lianmeng-pause-show');
        try { ad.style.setProperty('display', 'none', 'important'); } catch (e) {}
        try { ad.remove(); } catch (e) {}
        ncBumpStats(1, 'video');
      });
    }

    function bindPause() {
      const v = document.querySelector('video');
      if (v && !v._hkPauseBound) {
        v._hkPauseBound = true;
        v.addEventListener('pause', () => { setTimeout(closeAd, 0); }, { passive: true });
      }
    }
    const _unobHaokan = ncObserve(document.documentElement, function () {
      bindPause();
      if (document.querySelector(AD + '.lianmeng-pause-show')) closeAd();
    }, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    bindPause();

    const heal = setInterval(() => {
      if (document.hidden) return;
      try { closeAd(); } catch (e) {}
    }, 1200);

    window.addEventListener('pagehide', () => {
      try { _unobHaokan(); } catch (e) {}
      clearInterval(heal);
    }, { once: true });

    closeAd();
    dbg("[haokan-pause-ad] integrated ready");
  }

  function updateBaiduHotClass() {
    if (getScriptCfg().baiduhot) document.documentElement.classList.add('adc-hide-baiduhot');
    else document.documentElement.classList.remove('adc-hide-baiduhot');
  }

  function ncSiteNativeDarkCapable() {
    try {
      const htmlEl = document.documentElement;
      if (!htmlEl) return false;
      const cls = (htmlEl.className || '').replace(DARK_CLASS, '').replace('adc-hide-baiduhot', '');
      if (/darkmode|dark-mode|theme-dark|night|\bdark\b/i.test(cls)) return true;
      const dt = htmlEl.getAttribute && (htmlEl.getAttribute('data-theme') || '');
      if (/dark/i.test(dt)) return true;
      const cs = window.getComputedStyle(htmlEl);
      const scheme = cs ? String(cs.getPropertyValue('color-scheme') || '') : '';
      if (/dark/i.test(scheme)) return true;
      const meta = document.querySelector('meta[name="color-scheme"]');
      if (meta && /dark/i.test(meta.getAttribute('content') || '')) return true;
    } catch (e) {}
    return false;
  }

  function ncGetSelectorRules() {
    try { const v = getScriptCfg().customSelectors; return (typeof v === 'string') ? v : ''; } catch (e) { return ''; }
  }

  function ncSaveSelectorRules(v) {
    try { const c = getConfig(); if (!c.baidu) c.baidu = {}; c.baidu.customSelectors = String(v || ''); setConfig(c); return true; } catch (e) { return false; }
  }
  function ncParseSelectorRules(raw) {
    var out = [];
    try { String(raw || '').split(/[;\n]+/).forEach(function (seg) {
      var t = String(seg || '').trim(); if (!t) return;
      out.push(t.indexOf('{') >= 0 ? t : (t + '{display:none!important}'));
    }); } catch (e) {}
    return out;
  }

  const SELECTOR_REGISTRY = [
    { site: 'baidu.com',    sel: '#content_left',               use: '搜索结果列容器',     verified: '2026-12-08', desktopOnly: true },
    { site: 'baidu.com',    sel: '#content_left .c-container', use: 'PC 搜索结果卡片',    verified: '2026-12-08', mobile: '.c-result', mobileVerified: '' },
    { site: 'baidu.com',    sel: '.c-result-content',           use: '搜索结果正文区',     verified: '2026-12-08' },
    { site: 'google.com',   sel: '#rso',                       use: '搜索结果容器',       verified: '2026-12-08' },
    { site: 'google.com',   sel: '#rso div.g',                 use: '搜索结果卡片',       verified: '2026-12-08' },
    { site: 'google.com',   sel: '#hdtb-tls',                  use: '搜索工具栏',         verified: '2026-12-08', desktopOnly: true },
    { site: 'bing.com',     sel: '#b_results',                 use: '搜索结果容器',       verified: '2026-12-08' },
    { site: 'bing.com',     sel: '#b_results > li.b_algo',     use: '搜索结果条目',       verified: '2026-12-08' },
    { site: 'bing.com',     sel: '.b_algo',                     use: '搜索结果条目',       verified: '2026-12-08' },
    { site: 'zhihu.com',    sel: '.List-item',                 use: '信息流条目',         verified: '2026-12-08' },
    { site: 'zhihu.com',    sel: '.RichContent-inner',         use: '回答正文',           verified: '2026-12-08' },
    { site: 'zhihu.com',    sel: '.AuthorInfo-name',           use: '作者名',             verified: '2026-12-08' },
    { site: 'bilibili.com', sel: '.bili-video-card',           use: '视频卡片',           verified: '2026-12-08', desktopOnly: true },
    { site: 'bilibili.com', sel: '.video-list-item > .bili-video-card', use: '播放页推荐视频', verified: '2026-12-08', desktopOnly: true },
    { site: 'bilibili.com', sel: '.reply-item',                use: '评论条目',           verified: '2026-12-08', desktopOnly: true },
    { site: 'weibo.com',    sel: '.vue-recycle-scroller__item-view', use: '信息流条目',   verified: '2026-12-08', mobile: '.card', mobileVerified: '' },
    { site: 'weibo.com',    sel: '.wbpro-feed-content',        use: '微博正文',           verified: '2026-12-08', mobile: '.weibo-text', mobileVerified: '' },
    { site: 'youtube.com',  sel: 'ytd-rich-item-renderer',    use: '首页 / 频道视频卡片', verified: '2026-12-08' },
    { site: 'youtube.com',  sel: 'ytd-video-renderer',        use: '搜索结果视频',       verified: '2026-12-08' },
    { site: 'youtube.com',  sel: 'ytd-comment-thread-renderer', use: '评论',             verified: '2026-12-08' },
    { site: 'csdn.net',     sel: '#content_views',            use: '文章正文',           verified: '2026-12-08', desktopOnly: true },
    { site: 'csdn.net',     sel: '.blog-content-box',         use: '博客内容框',         verified: '2026-12-08', desktopOnly: true },
    { site: 'csdn.net',     sel: 'div.ad-container',          use: '广告容器',           verified: '2026-12-08', desktopOnly: true },
    { site: 'xiaohongshu.com', sel: 'section.note-item',      use: '信息流笔记卡片',     verified: '2026-12-08', desktopOnly: true },
    { site: 'xiaohongshu.com', sel: '.login-popup-container', use: '登录弹窗容器',       verified: '2026-12-08', desktopOnly: true },
    { site: 'juejin.cn',    sel: '.article-item',             use: '文章条目',           verified: '2026-12-08', desktopOnly: true },
    { site: 'juejin.cn',    sel: '.entry-item',               use: '信息流条目',         verified: '2026-12-08', desktopOnly: true },
    { site: 'douban.com',   sel: '.result-list .result',      use: '搜索结果条目',       verified: '2026-12-08', desktopOnly: true },
    { site: 'douban.com',   sel: 'table.olt tr',             use: '小组列表行',         verified: '2026-12-08', desktopOnly: true },
    { site: 'mp.weixin.qq.com', sel: '.rich_media_content',   use: '文章正文',           verified: '2026-12-08' },
    { site: 'mp.weixin.qq.com', sel: '.rich_media_area_extra', use: '正文尾部信息区',   verified: '2026-12-08' },
    { site: 'twitter.com',  sel: 'article',                  use: '推文条目',           verified: '2026-12-08' },
    { site: 'twitter.com',  sel: 'div[role="group"][id^="id"]', use: '推文操作区',       verified: '2026-12-08' }
  ];

  const NC_SEL_SITE_ALIAS = { 'google.com.hk': 'google.com', 'x.com': 'twitter.com', 'weibo.cn': 'weibo.com' };

  function ncSelectorHealthForHost(host, isMobile) {
    var h = String(host || '').toLowerCase();
    var site = NC_SEL_SITE_ALIAS[h] || h;
    if (site === h) {

      for (var ak in NC_SEL_SITE_ALIAS) {
        if (h.slice(-(ak.length + 1)) === '.' + ak) { site = NC_SEL_SITE_ALIAS[ak]; break; }
      }
    }
    var mob = (typeof isMobile === 'boolean') ? isMobile : (typeof IS_MOBILE !== 'undefined' && IS_MOBILE);
    return SELECTOR_REGISTRY.filter(function (e) {
      if (mob && e.desktopOnly) return false;
      return site === e.site || site.slice(-(e.site.length + 1)) === '.' + e.site;
    }).map(function (e) {
      var sel = (mob && e.mobile) ? e.mobile : e.sel;
      var n = -1;
      try { n = document.querySelectorAll(sel).length; } catch (err) { n = -1; }
      var row = { site: e.site, sel: sel, use: e.use, verified: e.verified, hits: n };
      if (mob && e.mobile) row.mobileVerified = e.mobileVerified || '';
      return row;
    });
  }

  function ncBuildSelectorDiagText(rows, host) {
    var L = [];
    L.push('NetClean 诊断信息');
    L.push('站点: ' + String(host || ''));
    try { L.push('页面: ' + location.origin + location.pathname); } catch (e) { L.push('页面: -'); }
    L.push('版本: v' + VERSION);
    rows = Array.isArray(rows) ? rows : [];
    var failed = rows.filter(function (r) { return !(r.hits > 0); });
    L.push('选择器体检（' + rows.length + ' 项，失效 ' + failed.length + ' 项）:');
    rows.forEach(function (r) {
      L.push('- ' + r.sel + '（' + r.use + '）: ' + (r.hits >= 0 ? ('命中 ' + r.hits + ' 个') : '选择器异常'));
    });
    if (failed.length) {
      L.push('失效选择器: ' + failed.map(function (r) { return r.sel; }).join(', '));
    }
    return L.join('\n');
  }
  function ncHostMatch(list, host) {
    if (!Array.isArray(list) || !host) return false;
    var h = String(host).toLowerCase();
    return list.indexOf('*') >= 0 || list.indexOf(h) >= 0;
  }
  function ncSiteOverride(cfg, key, host) {
    try { var ov = cfg && cfg.siteOverrides && cfg.siteOverrides[key]; if (!ov) return undefined;
      if (ncHostMatch(ov.force, host)) return 'force';
      if (ncHostMatch(ov.skip, host)) return 'skip'; } catch (e) {}
    return undefined;
  }

  function ncEffOn(cfg, key, host) {
    var ov = ncSiteOverride(cfg, key, host);
    if (ov === 'force') return true; if (ov === 'skip') return false;
    var v = cfg ? cfg[key] : undefined; return !!v;
  }

  function ncMigrateSiteOverrides(cfg) {
    try { if (!cfg.siteOverrides) cfg.siteOverrides = {};
      if (!cfg.siteOverrides.darkMode && (cfg.darkSkipHosts || cfg.darkForceHosts)) {
        cfg.siteOverrides.darkMode = { skip: Array.isArray(cfg.darkSkipHosts) ? cfg.darkSkipHosts.slice() : [],
          force: Array.isArray(cfg.darkForceHosts) ? cfg.darkForceHosts.slice() : [] };
      } } catch (e) {}
  }

  function ncSiteAlreadyDark() {
    try {
      const el = document.body || document.documentElement;
      if (!el) return false;
      const bg = getComputedStyle(el).backgroundColor || '';
      const m = bg.match(/rgba?\(([^)]+)\)/);
      if (!m) return false;
      const p = m[1].split(',').map(Number);
      const alpha = p.length > 3 ? p[3] : 1;
      if (alpha < 0.1) return false;
      const lum = 0.2126 * p[0] + 0.7152 * p[1] + 0.0722 * p[2];
      return lum < 70;
    } catch (e) { return false; }
  }

  let _ncPrefersDarkBound = false;

  function applyDarkMode() {
    const cfg = getScriptCfg();
    updateBaiduHotClass();
    const htmlEl = document.documentElement;
    const host = String(HOST || (location && location.hostname) || '').toLowerCase();
    ncMigrateSiteOverrides(cfg);
    const _ov = ncSiteOverride(cfg, 'darkMode', host);
    const forced = _ov === 'force';
    const skipped = _ov === 'skip';

    let wantDark = !!cfg.darkMode;
    if (forced) wantDark = true;
    let standDown = false;
    if (wantDark && !forced && (skipped || ncSiteAlreadyDark() || ncSiteNativeDarkCapable())) {
      wantDark = false; standDown = true;
    }
    htmlEl.classList.toggle(DARK_CLASS, wantDark);

    try {
      if (standDown) htmlEl.setAttribute('data-nc-dark-standdown', '1');
      else htmlEl.removeAttribute('data-nc-dark-standdown');
    } catch (e) {}

    if (standDown && host && !_ncStandDownNotified[host]) {
      _ncStandDownNotified[host] = 1;
      try { notify('本站已自带暗黑模式，脚本已让行（可在油猴菜单里强制接管）'); } catch (e) {}
    }

    try { if (getScriptCfg().baidueye) applyEyeCare(); } catch (e) {}

    if (wantDark) { try { ncInitForceDarkObserver(); ncScheduleForceScan(500); } catch (e) {} }

    if (!_ncPrefersDarkBound) {
      _ncPrefersDarkBound = true;
      prefersDark.addEventListener('change', (e) => {
        if (getScriptCfg().darkMode !== true) return;

        const h = document.documentElement;
        h.classList.toggle(DARK_CLASS, ncIsFineDarkSite() || (!ncSiteAlreadyDark() && e.matches));
        try { if (getScriptCfg().baidueye) applyEyeCare(); } catch (e) {}
      });
    }
  }

  function ncLightenForDark(color, ratio) {
    try {
      const m = color.match(/(\d+(?:\.\d+)?)\D+(\d+(?:\.\d+)?)\D+(\d+(?:\.\d+)?)/);
      if (!m) return 'rgba(255,250,240,1)';
      const k = ratio || 0.78;
      const lift = (v) => Math.round(Number(v) + (255 - Number(v)) * k);
      return 'rgba(' + lift(m[1]) + ',' + lift(m[2]) + ',' + lift(m[3]) + ',1)';
    } catch (e) { return 'rgba(255,250,240,1)'; }
  }

  function ncParseHM(s) {
    var m = /^(\d{1,2}):(\d{2})$/.exec((s || '').trim());
    if (!m) return -1;
    var h = +m[1], mm = +m[2];
    if (h > 23 || mm > 59) return -1;
    return h * 60 + mm;
  }

  function ncSunTimes(lat, lon, date) {
    try {
      lat = Number(lat); lon = Number(lon);
      if (!isFinite(lat) || !isFinite(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) return null;
      var d = (date instanceof Date) ? date : new Date(date);
      if (isNaN(d.getTime())) return null;
      var rad = Math.PI / 180, deg = 180 / Math.PI;

      var start = Date.UTC(d.getUTCFullYear(), 0, 0);
      var N = Math.floor((Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - start) / 86400000);
      var lngHour = lon / 15;
      var calc = function (t, isRise) {
        var M = (0.9856 * t) - 3.289;
        var L = M + (1.916 * Math.sin(M * rad)) + (0.020 * Math.sin(2 * M * rad)) + 282.634;
        L = ((L % 360) + 360) % 360;
        var RA = Math.atan(0.91764 * Math.tan(L * rad)) * deg;
        RA = ((RA % 360) + 360) % 360;
        var Lq = (Math.floor(L / 90) * 90), RAq = (Math.floor(RA / 90) * 90);
        RA = RA + (Lq - RAq);
        RA = RA / 15;
        var sinDec = 0.39782 * Math.sin(L * rad);
        var cosDec = Math.cos(Math.asin(sinDec));
        var cosH = (Math.cos(90.833 * rad) - (sinDec * Math.sin(lat * rad))) / (cosDec * Math.cos(lat * rad));
        if (cosH > 1) return { polar: 'night' };
        if (cosH < -1) return { polar: 'day' };
        var H = (isRise ? 360 - Math.acos(cosH) * deg : Math.acos(cosH) * deg) / 15;
        var T = H + RA - (0.06571 * t) - 6.622;
        var UT = T - lngHour;
        UT = ((UT % 24) + 24) % 24;
        return { minutes: Math.round(UT * 60) };
      };
      var tRise = N + ((6 - lngHour) / 24);
      var tSet = N + ((18 - lngHour) / 24);
      var rise = calc(tRise, true), set = calc(tSet, false);
      if (rise.polar || set.polar) return { polar: rise.polar || set.polar, sunrise: null, sunset: null };
      return { sunrise: rise.minutes, sunset: set.minutes, polar: null };
    } catch (e) { return null; }
  }

  var NC_TZ_LATLON = {
    'Asia/Singapore': [1.35, 103.82], 'Asia/Shanghai': [31.23, 121.47], 'Asia/Chongqing': [29.56, 106.55],
    'Asia/Taipei': [25.03, 121.56], 'Asia/Hong_Kong': [22.32, 114.17], 'Asia/Tokyo': [35.68, 139.69],
    'Asia/Seoul': [37.57, 126.98], 'Asia/Bangkok': [13.76, 100.5], 'Asia/Kuala_Lumpur': [3.14, 101.69],
    'Asia/Jakarta': [-6.21, 106.85], 'Europe/London': [51.5, -0.12], 'Europe/Paris': [48.86, 2.35],
    'Europe/Berlin': [52.52, 13.4], 'America/New_York': [40.71, -74.0], 'America/Chicago': [41.88, -87.63],
    'America/Los_Angeles': [34.05, -118.24], 'Australia/Sydney': [-33.87, 151.21]
  };
  function ncEyeSunLatLon(cfg) {
    try {
      var la = parseFloat(cfg && cfg.baidueyeLat), lo = parseFloat(cfg && cfg.baidueyeLon);
      if (isFinite(la) && isFinite(lo) && la >= -90 && la <= 90 && lo >= -180 && lo <= 180) return [la, lo];
      var tz = '';
      try { tz = (Intl.DateTimeFormat().resolvedOptions() || {}).timeZone || ''; } catch (e) {}
      if (tz && NC_TZ_LATLON[tz]) return NC_TZ_LATLON[tz];
      return null;
    } catch (e) { return null; }
  }

  function ncEyeSunAutoActive(cfg, now) {
    try {
      if (!cfg || !cfg.baidueyeSunAuto) return false;
      var d = (now instanceof Date) ? now : new Date();
      var curLocal = d.getHours() * 60 + d.getMinutes();
      var ll = ncEyeSunLatLon(cfg);
      if (!ll) return curLocal >= 18 * 60 + 30 || curLocal < 6 * 60 + 30;
      var ms = d.getTime();
      var utcMid = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
      var jan1 = Date.UTC(d.getUTCFullYear(), 0, 1);
      var dn = Math.floor((utcMid - jan1) / 86400000) + 1;
      var events = [];
      for (var k = -1; k <= 1; k++) {
        var dayDate = new Date(utcMid + k * 86400000);
        var st = ncSunTimes(ll[0], ll[1], dayDate);
        if (!st) return curLocal >= 18 * 60 + 30 || curLocal < 6 * 60 + 30;
        if (st.polar === 'night') return true;
        if (st.polar === 'day') return false;
        if (st.sunrise == null || st.sunset == null) return false;
        var base = jan1 + (dn + k - 1) * 86400000;
        events.push({ t: base + st.sunrise * 60000, type: 'rise' });
        events.push({ t: base + st.sunset * 60000, type: 'set' });
      }
      events.sort(function (a, b) { return a.t - b.t; });
      var last = null;
      for (var i = 0; i < events.length; i++) { if (events[i].t <= ms) last = events[i]; else break; }
      if (!last) return false;
      return last.type === 'set';
    } catch (e) { return false; }
  }
  function ncEyeWindowActive(cfg) {
    if (!cfg || !cfg.baidueyeScheduleEnabled) return false;
    var a = ncParseHM(cfg.baidueyeScheduleOn || '07:00'), b = ncParseHM(cfg.baidueyeScheduleOff || '22:00');
    if (a < 0 || b < 0) return false;
    var cur = new Date().getHours() * 60 + new Date().getMinutes();
    if (a <= b) return cur >= a && cur < b;
    return cur >= a || cur < b;
  }
  function applyEyeCare() {
    const cfg = getScriptCfg();
    ncEyeScheduleSync();

    var _ncReducedMotion = false;
    try { _ncReducedMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) {}
    var _eyeFade = cfg.baidueyeFade && !_ncReducedMotion;
    const existingOverlay = document.getElementById('nc-eye-overlay');
    ncEyeRestStop();

    const _sunNight = cfg.baidueyeSunAuto && ncEyeSunAutoActive(cfg);
    if (!(cfg.baidueye || (cfg.baidueyeScheduleEnabled && ncEyeWindowActive(cfg)) || _sunNight)) {
      if (existingOverlay) {

        if (_eyeFade && !existingOverlay.getAttribute('data-nc-fading')) {
          existingOverlay.setAttribute('data-nc-fading', '1');
          existingOverlay.style.transition = 'background .6s ease, opacity .6s ease';
          existingOverlay.style.opacity = '0';
          setTimeout(function () { try { existingOverlay.remove(); } catch (e) {} }, 650);
        } else {
          existingOverlay.remove();
        }
      }
      return;
    }
    const color = cfg.baidueyecolor || 'rgba(204,232,207,1)';
    const strength = cfg.baidueyestrength || 'standard';
    const alphaMap = { soft: 0.16, standard: 0.26, strong: 0.38 };
    const alpha = Object.prototype.hasOwnProperty.call(alphaMap, strength) ? alphaMap[strength] : 0.26;

    const isDarkNow = document.documentElement.classList.contains(DARK_CLASS);
    const overlayBg = isDarkNow
      ? ncColorToRgba(ncLightenForDark(color), Math.min(alpha, 0.14))
      : ncColorToRgba(color, alpha);
    let overlayEl = existingOverlay;
    var _isNewOverlay = !overlayEl;
    if (!overlayEl) {
      overlayEl = document.createElement('div');
      overlayEl.id = 'nc-eye-overlay';

      (document.documentElement || document.body).appendChild(overlayEl);
    }

    overlayEl.style.cssText = 'position:fixed;inset:0;z-index:2147483640;pointer-events:none;mix-blend-mode:multiply;background:' + overlayBg + ';' + (_eyeFade ? 'transition:background .6s ease, opacity .6s ease;' : '');
    if (_eyeFade) {
      overlayEl.removeAttribute('data-nc-fading');
      if (_isNewOverlay) {

        overlayEl.style.opacity = '0';
        setTimeout(function () { try { overlayEl.style.opacity = '1'; } catch (e) {} }, 30);
      } else {
        overlayEl.style.opacity = '1';
      }
    }

    if (cfg.baidueyerest) ncEyeRestStart();
  }

  function ncEyeScheduleSync() {
    try {
      const cfg = getScriptCfg();
      if (cfg && (cfg.baidueyeScheduleEnabled || cfg.baidueyeSunAuto)) {
        ncInterval(function () { try { var _sc = getScriptCfg(); if (_sc && (_sc.baidueyeScheduleEnabled || _sc.baidueyeSunAuto)) applyEyeCare(); } catch (e) {} }, 60000, 'eyecare-schedule');
      } else {
        ncClearIntervalById('eyecare-schedule');
      }
    } catch (e) {}
  }
  ncEyeScheduleSync();

  let _ncRestTimer = null;
  function ncEyeRestStart() {
    if (_ncRestTimer) return;
    const cfg = getScriptCfg();
    if (!cfg.baidueye || !cfg.baidueyerest) return;
    _ncRestTimer = setInterval(function () {
      try {
        zkToast('护眼提醒：远眺 20 英尺（6 米）外的物体 20 秒（20-20-20 法则）', { type: 'ok', dur: 8000 });
      } catch (e) {}
    }, 20 * 60 * 1000);
  }
  function ncEyeRestStop() {
    if (_ncRestTimer) { try { clearInterval(_ncRestTimer); } catch (e) {} _ncRestTimer = null; }
  }

  function ncColorToRgba(color, alpha) {
    const inputStr = String(color || '').trim();
    const matchArr = inputStr.match(/rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/);
    if (matchArr) return 'rgba(' + (+matchArr[1]) + ',' + (+matchArr[2]) + ',' + (+matchArr[3]) + ',' + alpha + ')';
    const hexBody = inputStr.replace('#', '');
    if (/^[0-9a-fA-F]{6}$/.test(hexBody)) {
      return 'rgba(' + parseInt(hexBody.substring(0,2),16) + ',' + parseInt(hexBody.substring(2,4),16) + ',' + parseInt(hexBody.substring(4,6),16) + ',' + alpha + ')';
    }
    return 'rgba(199,237,204,' + alpha + ')';
  }

  const NC_COPY_TRACK = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'spm', 'from', 'source', 'ref', 'share_token', 'share_source', 'vd_source'];
  const NC_COPY_SUFFIX = /^(本文为|本文链接|本文地址|文章地址|原文链接|来源[：:]|作者[：:]|版权声明|原标题[：:]|本文经授权|扫码关注|关注公众号|责任编辑[：:]|免责声明|本文来自|转载请注明|侵删|声明[：:])/;

  function ncCleanCopiedText(text) {
    let out = String(text == null ? '' : text);

    out = out.replace(/https?:\/\/[^\s"'<>]+/g, function (u) {
      try {
        const url = new URL(u);
        NC_COPY_TRACK.forEach(function (k) { url.searchParams.delete(k); });
        return url.toString();
      } catch (e) { return u; }
    });

    const lines = out.split(/\r?\n/);
    while (lines.length > 1 && NC_COPY_SUFFIX.test(lines[lines.length - 1].trim())) lines.pop();
    return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  }

  function initCleanCopy() {
    if (ncSkip('copy')) return;
    if (!getScriptCfg().cleanCopy) return;
    document.addEventListener('copy', function(e) {
      try {
        const sel = window.getSelection();
        const text = sel ? sel.toString() : '';
        if (!text || !text.trim()) return;
        const cleaned = ncCleanCopiedText(text);
        if (cleaned === text) return;
        if (e.clipboardData) {

          e.clipboardData.setData('text/plain', cleaned);
        } else {
          e.preventDefault();
          if (typeof GM_setClipboard === 'function') GM_setClipboard(cleaned, 'text');
        }
      } catch (err) {}
    }, true);
  }

  function ncVideoSpeedToSpeed(t) {
    t = Math.max(0, Math.min(100, Number(t) || 0));
    return t <= 50 ? 0.1 * Math.pow(10, t / 50) : Math.pow(16, (t - 50) / 50);
  }
  function ncVideoSpeedToSlider(s) {
    s = Math.max(0.1, Math.min(16, Number(s) || 1));
    return Math.round(s <= 1 ? 50 * Math.log(s / 0.1) / Math.LN10 : 50 + 50 * Math.log(s) / Math.log(16));
  }
  function ncVideoSpeedLabel(s) {
    s = Math.max(0.1, Math.min(16, Number(s) || 1));
    var r = Math.round(s * 100) / 100;
    return (r === Math.round(r) ? String(Math.round(r)) : String(r)) + 'x';
  }

  function ncIsOwnUI(el) {
    try {
      if (!el || el.nodeType !== 1) return false;
      if (el.id === 'nc-video-float') return true;
      if (el.hasAttribute && el.hasAttribute('data-nc-ignore')) return true;
      if (el.closest && el.closest('#zk-set-cleaner-settings,#zk-set-help-backdrop,#zk-set-help-pop,#zk-toast,#zk-toast-top,#nc-ad-badge,#nc-modal,#zk-dlg,#nc-rescue-box')) return true;
      if (el.closest && el.closest('[data-nc-ignore]')) return true;
    } catch (e) {}
    return false;
  }

  var NC_VIDEO_CACHE = { t: 0, list: [] };
  function ncAllVideos() {
    var now = Date.now();
    if (NC_VIDEO_CACHE.list.length && now - NC_VIDEO_CACHE.t < 600) return NC_VIDEO_CACHE.list;
    var out = [];
    try { $$('video').forEach(function (v) { if (!ncIsOwnUI(v)) out.push(v); }); } catch (e) {}
    try {
      var all = document.querySelectorAll('*');
      for (var i = 0; i < all.length; i++) {
        var h = all[i];
        if (ncIsOwnUI(h)) continue;
        var sr = h.shadowRoot;
        if (!sr || !sr.querySelectorAll) continue;
        var vs = sr.querySelectorAll('video');
        for (var j = 0; j < vs.length; j++) out.push(vs[j]);
      }
    } catch (e) {}
    NC_VIDEO_CACHE = { t: now, list: out };
    return out;
  }
  function ncHasVideo() { return ncAllVideos().length > 0; }

  function ncApplyVideoSpeed(s) {
    try { s = Math.max(0.1, Math.min(16, parseFloat(s) || 1)); ncAllVideos().forEach(function (v) { try { v.playbackRate = s; } catch (e) {} }); } catch (e) {}
  }

  var NC_VIDEO_FLOAT_TD = null;
  function ncSetVideoFloat(on) {
    try { if (NC_VIDEO_FLOAT_TD) { NC_VIDEO_FLOAT_TD(); NC_VIDEO_FLOAT_TD = null; } } catch (e) {}
    if (on) { try { NC_VIDEO_FLOAT_TD = ncInitVideoFloat(); } catch (e) {} }
  }
  function ncInitVideoFloat() {
    var BALL_ID = 'nc-video-float';
    var oldEl = document.getElementById(BALL_ID);
    if (oldEl) { try { oldEl.remove(); } catch (e) {} }

    var css = '#' + BALL_ID + '{position:fixed;right:16px;bottom:92px;z-index:2147483000;font:12px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Microsoft YaHei",sans-serif}'
      + '#' + BALL_ID + ' *{box-sizing:border-box}'
      + '#' + BALL_ID + ' .ncvf-ball{width:38px;height:38px;padding:0;border-radius:50%;border:none;background:rgba(22,119,255,.92);color:#fff;font-size:16px;line-height:1;display:flex;align-items:center;justify-content:center;cursor:grab;box-shadow:0 4px 14px rgba(0,0,0,.26);user-select:none;-webkit-user-select:none;touch-action:none;transition:transform .15s,box-shadow .15s}'
      + '#' + BALL_ID + ' .ncvf-ball:hover{transform:scale(1.08);box-shadow:0 6px 18px rgba(0,0,0,.32)}'
      + '#' + BALL_ID + ' .ncvf-ball:active{cursor:grabbing}'
      + '#' + BALL_ID + ' .ncvf-panel{position:absolute;right:0;bottom:46px;width:196px;background:#fff;color:#1e293b;border:1px solid #e2e8f0;border-radius:11px;box-shadow:0 10px 26px rgba(0,0,0,.2);padding:10px;display:none}'
      + '#' + BALL_ID + '.open .ncvf-panel{display:block}'
      + '#' + BALL_ID + ' .ncvf-row{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:7px}'
      + '#' + BALL_ID + ' .ncvf-label{font-size:12px;font-weight:600;white-space:nowrap;color:#1e293b}'
      + '#' + BALL_ID + ' .ncvf-val{color:#1677ff;font-weight:700;min-width:38px;text-align:right;font-size:12px;font-variant-numeric:tabular-nums}'
      + '#' + BALL_ID + ' .ncvf-slider{width:100%;-webkit-appearance:none;appearance:none;height:5px;background:#e6e8eb;border-radius:3px;outline:none;margin:0 0 9px}'
      + '#' + BALL_ID + ' .ncvf-slider::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;border-radius:50%;background:#1677ff;border:2px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,.3);cursor:pointer}'
      + '#' + BALL_ID + ' .ncvf-slider::-moz-range-thumb{width:12px;height:12px;border:2px solid #fff;border-radius:50%;background:#1677ff;cursor:pointer}'
      + '#' + BALL_ID + ' .ncvf-sw{width:34px;height:18px;border-radius:18px;background:#cbd5e1;position:relative;cursor:pointer;transition:background .2s;flex:none}'
      + '#' + BALL_ID + ' .ncvf-sw i{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:#fff;transition:left .2s}'
      + '#' + BALL_ID + ' .ncvf-sw.on{background:#1677ff}'
      + '#' + BALL_ID + ' .ncvf-sw.on i{left:18px}'
      + '#' + BALL_ID + ' .ncvf-reset{width:100%;padding:5px;border:1px solid #e2e8f0;background:#f8fafc;color:#475569;border-radius:7px;cursor:pointer;font-size:11px;font-family:inherit}'
      + '#' + BALL_ID + ' .ncvf-reset:hover{background:#eef2ff;border-color:#a5b4fc;color:#4338ca}'

      + '#' + BALL_ID + '.idle{opacity:.32;transition:opacity .25s}'
      + '#' + BALL_ID + '.idle:hover{opacity:1}'
      + '#' + BALL_ID + ' .ncvf-hint{font-size:10.5px;color:#94a3b8;margin-top:6px;text-align:center;line-height:1.4}';

    var wrap = document.createElement('div');
    wrap.id = BALL_ID;
    wrap.setAttribute('data-nc-ignore', '1');
    var st = document.createElement('style'); st.textContent = css; wrap.appendChild(st);
    var ball = document.createElement('button'); ball.type = 'button'; ball.className = 'ncvf-ball'; ball.title = '视频倍速 / 静默播放'; ball.textContent = '⚡';
    var panel = document.createElement('div'); panel.className = 'ncvf-panel';
    panel.innerHTML = '<div class="ncvf-row"><span class="ncvf-label">播放倍速</span><span class="ncvf-val" data-role="val"></span></div>'
      + '<input type="range" class="ncvf-slider" min="0" max="100" step="1" aria-label="播放倍速">'
      + '<div class="ncvf-row"><span class="ncvf-label">静默播放</span><div class="ncvf-sw" data-role="mute"><i></i></div></div>'
      + '<button type="button" class="ncvf-reset">恢复 1x</button>'
      + '<div class="ncvf-hint" data-role="hint">本页未检测到视频，仍可正常使用</div>';
    wrap.appendChild(ball); wrap.appendChild(panel);
    (document.body || document.documentElement).appendChild(wrap);

    var slider = panel.querySelector('.ncvf-slider');
    var valEl = panel.querySelector('[data-role="val"]');
    var muteSw = panel.querySelector('[data-role="mute"]');
    var cur = Math.max(0.1, Math.min(16, parseFloat(getScriptCfg().videoSpeed) || 1));
    var muted = null;
    var render = function () {
      slider.value = ncVideoSpeedToSlider(cur);
      valEl.textContent = ncVideoSpeedLabel(cur);
      muteSw.classList.toggle('on', muted === true);
    };
    var persist = function (s) {
      try {
        var c = getConfig();
        if (!c.baidu) c.baidu = {};
        c.baidu.videoSpeed = String(Math.round(s * 100) / 100);
        setConfig(c);
      } catch (e) {}
    };
    var applyMute = function () {
      if (muted === null) return;
      try { ncAllVideos().forEach(function (v) { try { v.muted = muted; } catch (e) {} }); } catch (e) {}
    };
    var apply = function (s) { ncApplyVideoSpeed(s); applyMute(); };
    slider.addEventListener('input', function () { cur = ncVideoSpeedToSpeed(this.value); valEl.textContent = ncVideoSpeedLabel(cur); ncApplyVideoSpeed(cur); });
    slider.addEventListener('change', function () { persist(cur); });
    muteSw.addEventListener('click', function () { muted = (muted === true) ? false : true; render(); applyMute(); });
    panel.querySelector('.ncvf-reset').addEventListener('click', function () { cur = 1; render(); persist(1); apply(1); });

    var drag = null, moved = false, suppressClick = false;
    ball.addEventListener('pointerdown', function (e) {
      var r = wrap.getBoundingClientRect();
      drag = { x: e.clientX, y: e.clientY, ox: r.left, oy: r.top }; moved = false;
      try { ball.setPointerCapture(e.pointerId); } catch (e2) {}
    });
    ball.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
      if (!moved) return;
      wrap.style.left = Math.max(0, Math.min(window.innerWidth - 38, drag.ox + dx)) + 'px';
      wrap.style.top = Math.max(0, Math.min(window.innerHeight - 38, drag.oy + dy)) + 'px';
      wrap.style.right = 'auto'; wrap.style.bottom = 'auto';
    });
    ball.addEventListener('pointerup', function () {
      if (drag && moved) {
        suppressClick = true; setTimeout(function () { suppressClick = false; }, 60);
        try { GM_setValue('nc_videofloat_pos', JSON.stringify({ l: wrap.style.left, t: wrap.style.top })); } catch (e2) {}
      }
      drag = null;
    });
    ball.addEventListener('click', function () { if (suppressClick) return; wrap.classList.toggle('open'); });
    try {
      var pos = GM_getValue('nc_videofloat_pos', null);
      if (typeof pos === 'string') { try { pos = JSON.parse(pos); } catch (e3) { pos = null; } }
      if (pos && pos.l && pos.t) { wrap.style.left = pos.l; wrap.style.top = pos.t; wrap.style.right = 'auto'; wrap.style.bottom = 'auto'; }
    } catch (e) {}

    var syncVisible = function () {
      try {
        var has = ncHasVideo();
        wrap.classList.toggle('idle', !has);
        ball.title = has ? '视频倍速 / 静默播放' : '视频倍速 / 静默播放（本页暂未检测到视频，仍可使用）';
        var p = panel.querySelector('[data-role="hint"]');
        if (p) p.style.display = has ? 'none' : '';
      } catch (e) {}
    };
    var _visTimer = null;
    var scheduleSync = function () {
      if (_visTimer) return;
      _visTimer = setTimeout(function () { _visTimer = null; syncVisible(); }, 400);
    };
    syncVisible();
    var _ob = null;
    try { _ob = ncObserve(document.documentElement, scheduleSync, { childList: true, subtree: true }); } catch (e) {}
    render();

    return function teardown() {
      try { _ob && _ob(); } catch (e) {}
      try { if (_visTimer) clearTimeout(_visTimer); } catch (e) {}
      try { wrap.remove(); } catch (e) {}
    };
  }

  var NC_VIDEO_VOL_KEY = 'nc_video_volume_v1';
  function ncVideoVolLoad() {
    try {
      if (typeof GM_getValue !== 'function') return null;
      var v = parseFloat(GM_getValue(NC_VIDEO_VOL_KEY, null));
      return (isFinite(v) && v >= 0 && v <= 1) ? v : null;
    } catch (e) { return null; }
  }
  function ncVideoVolSave(v) {
    try { if (typeof GM_setValue === 'function') GM_setValue(NC_VIDEO_VOL_KEY, String(v)); } catch (e) {}
  }
  function ncVideoVolBind(video) {
    if (!video || video._ncVolBound) return;
    video._ncVolBound = true;
    try {
      video.addEventListener('volumechange', function () {
        try { if (getScriptCfg().videoVolMemory) ncVideoVolSave(video.volume); } catch (e) {}
      });
    } catch (e) {}
  }
  function ncVideoVolApply(video) {
    if (!video || !getScriptCfg().videoVolMemory) return;
    var v = ncVideoVolLoad();
    if (v == null) return;
    try { video.volume = v; } catch (e) {}
  }
  function ncApplyVideoLoop() {
    try {
      var on = !!getScriptCfg().videoLoop;
      ncAllVideos().forEach(function (v) { try { v.loop = on; } catch (e) {} });
    } catch (e) {}
  }

  var _ncVideoEnhObsOff = null;
  function ncInitVideoEnhanceRuntime() {
    try { if (_ncVideoEnhObsOff) { _ncVideoEnhObsOff(); _ncVideoEnhObsOff = null; } } catch (e) {}
    var cfg = getScriptCfg();
    if (!cfg.videoLoop && !cfg.videoVolMemory) return;
    ncApplyVideoLoop();
    ncAllVideos().forEach(function (v) { ncVideoVolBind(v); ncVideoVolApply(v); });
    try {
      _ncVideoEnhObsOff = ncObserve(document.documentElement, function (muts) {
        for (var i = 0; i < muts.length; i++) {
          var added = muts[i].addedNodes || [];
          for (var j = 0; j < added.length; j++) {
            var node = added[j];
            if (!node || node.nodeType !== 1) continue;
            if (node.tagName === 'VIDEO') {
              try { if (getScriptCfg().videoLoop) node.loop = true; } catch (e) {}
              ncVideoVolBind(node); ncVideoVolApply(node);
            } else if (node.querySelectorAll) {
              node.querySelectorAll('video').forEach(function (v) {
                try { if (getScriptCfg().videoLoop) v.loop = true; } catch (e) {}
                ncVideoVolBind(v); ncVideoVolApply(v);
              });
            }
          }
        }
      }, { childList: true, subtree: true });
    } catch (e) {}
  }
  var NC_VIDEO_ENH_TD = null;
  function ncSetVideoEnhance(on) {
    try { if (NC_VIDEO_ENH_TD) { NC_VIDEO_ENH_TD(); NC_VIDEO_ENH_TD = null; } } catch (e) {}
    if (on) { try { NC_VIDEO_ENH_TD = ncInitVideoEnhance(); } catch (e) {} }
  }

  function ncVideoEnhShotCapture(v, done) {
    var doneOnce = false;
    var finish = function () { if (doneOnce) return; doneOnce = true; try { done(); } catch (e) {} };
    try {
      if (v && typeof v.requestVideoFrameCallback === 'function') {
        var timer = setTimeout(finish, 250);
        v.requestVideoFrameCallback(function () { try { clearTimeout(timer); } catch (e) {} finish(); });
        return;
      }
    } catch (e) {}
    finish();
  }
  function ncVideoEnhShot() {
    var vs = ncAllVideos();
    var v = null;
    for (var i = 0; i < vs.length; i++) {
      if (vs[i].readyState >= 2 && vs[i].videoWidth > 0) { v = vs[i]; break; }
    }
    if (!v) { try { notify(t('videoEnh.noVideo') || '当前页面没有可截图的视频'); } catch (e) {} return; }
    ncVideoEnhShotCapture(v, function () {
    try {
      var cv = document.createElement('canvas');
      cv.width = v.videoWidth; cv.height = v.videoHeight;
      var ctx = cv.getContext('2d');
      ctx.drawImage(v, 0, 0, cv.width, cv.height);
      cv.toBlob(function (blob) {
        if (!blob) { try { notify(t('videoEnh.shotFail')); } catch (e) {} return; }
        try {
          var url = URL.createObjectURL(blob);
          var a = document.createElement('a');
          a.href = url; a.download = 'netclean-screenshot-' + Date.now() + '.png';
          (document.body || document.documentElement).appendChild(a);
          a.click(); a.remove();
          setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) {} }, 5000);
          try { notify(t('videoEnh.shotOk') || '截图已下载'); } catch (e) {}
        } catch (e) { try { notify(t('videoEnh.shotFail')); } catch (e2) {} }
      }, 'image/png');
    } catch (e) { try { notify(t('videoEnh.shotFail')); } catch (e2) {} }
    });
  }
  function ncInitVideoEnhance() {
    var BAR_ID = 'nc-video-enhance';
    var oldEl = document.getElementById(BAR_ID);
    if (oldEl) { try { oldEl.remove(); } catch (e) {} }
    var cfg = getScriptCfg();
    var css = '#' + BAR_ID + '{position:fixed;right:16px;bottom:150px;z-index:2147483000;display:flex;gap:8px;font:12px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Microsoft YaHei",sans-serif}'
      + '#' + BAR_ID + ' button{padding:6px 12px;border-radius:16px;border:1px solid rgba(0,0,0,.08);background:rgba(255,255,255,.92);color:#1e293b;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.18);font-size:12px;font-family:inherit}'
      + '#' + BAR_ID + ' button:hover{background:#eef2ff;border-color:#a5b4fc;color:#4338ca}'
      + '#' + BAR_ID + '.idle{opacity:.32;transition:opacity .25s}'
      + '#' + BAR_ID + '.idle:hover{opacity:1}';
    var wrap = document.createElement('div');
    wrap.id = BAR_ID;
    wrap.setAttribute('data-nc-ignore', '1');
    var st = document.createElement('style'); st.textContent = css; wrap.appendChild(st);
    if (cfg.videoPip) {
      var pipBtn = document.createElement('button'); pipBtn.type = 'button';
      pipBtn.textContent = t('videoEnh.pip') || '画中画';
      pipBtn.title = t('videoEnh.pip') || '画中画';
      pipBtn.addEventListener('click', function () {
        try {
          if (document.pictureInPictureElement) { document.exitPictureInPicture(); return; }
          var vs = ncAllVideos();
          var v = null;
          for (var i = 0; i < vs.length; i++) { if (!vs[i].paused) { v = vs[i]; break; } }
          if (!v) v = vs[0];
          if (!v || typeof v.requestPictureInPicture !== 'function') { notify(t('videoEnh.pipFail')); return; }
          v.requestPictureInPicture().catch(function () { try { notify(t('videoEnh.pipFail')); } catch (e) {} });
        } catch (e) { try { notify(t('videoEnh.pipFail')); } catch (e2) {} }
      });
      wrap.appendChild(pipBtn);
    }
    if (cfg.videoShot) {
      var shotBtn = document.createElement('button'); shotBtn.type = 'button';
      shotBtn.textContent = t('videoEnh.shot') || '截图';
      shotBtn.title = t('videoEnh.shot') || '截图';
      shotBtn.addEventListener('click', function () { ncVideoEnhShot(); });
      wrap.appendChild(shotBtn);
    }
    (document.body || document.documentElement).appendChild(wrap);
    var syncVisible = function () {
      try { wrap.classList.toggle('idle', !ncHasVideo()); } catch (e) {}
    };
    var _visTimer = null;
    var scheduleSync = function () {
      if (_visTimer) return;
      _visTimer = setTimeout(function () { _visTimer = null; syncVisible(); }, 400);
    };
    syncVisible();
    var _ob = null;
    try { _ob = ncObserve(document.documentElement, scheduleSync, { childList: true, subtree: true }); } catch (e) {}
    return function teardown() {
      try { _ob && _ob(); } catch (e) {}
      try { if (_visTimer) clearTimeout(_visTimer); } catch (e) {}
      try { wrap.remove(); } catch (e) {}
    };
  }

  function initVideoSpeedControl() {
    if (ncSkip('video')) return;
    const cfg = getScriptCfg();
    const speed = parseFloat(cfg.videoSpeed) || 1;

    let _unobSpeed = null;
    const applyAll = () => ncApplyVideoSpeed(speed);
    if (speed !== 1) {
      applyAll();

      _unobSpeed = ncObserve(document.documentElement, function (muts) {
        for (const m of muts) {
          for (const node of m.addedNodes) {
            if (node.nodeType !== 1) continue;
            if (node.tagName === 'VIDEO') { try { node.playbackRate = speed; } catch (e) {} }
            else if (node.querySelector) applyAll();
          }
        }
      }, { childList: true, subtree: true });
    }

    ncSetVideoFloat(!!cfg.videoSpeedFloat);

    ncSetVideoEnhance(!!(cfg.videoPip || cfg.videoShot));
    ncInitVideoEnhanceRuntime();

    const stop = () => {
      try { _unobSpeed && _unobSpeed(); } catch (e) {}
      ncSetVideoFloat(false);
      ncSetVideoEnhance(false);
      try { if (_ncVideoEnhObsOff) { _ncVideoEnhObsOff(); _ncVideoEnhObsOff = null; } } catch (e) {}
    };
    window.addEventListener('pagehide', stop, { once: true });
    document.addEventListener('adckill:teardown', stop);
  }

  const NC_SEL = ' selected';

  let _HELP = null;
  function getHELP() {
    if (_HELP) return _HELP;
  _HELP = {
    kgbaidued: { title: '百度广告过滤', effect: '屏蔽百度搜索、知道、百科、文库、贴吧、视频等全站的联盟广告与推广内容。', impl: '文档启动前 GM_addStyle 注入隐藏规则（如 .ec_wise_ad、.ec-ad-result），再由 MutationObserver 在 DOM 变化时二次清理残留广告。3C 新增原生 :has() 关系规则（W3C Selectors Level 4；Chrome 105+/Safari 15.4+/Firefox 121+）：旧做法只能藏广告节点本身、残留外层卡片留空白洞，:has() 让浏览器在样式层按子节点特征直接隐藏父容器（如 div:has(> .ec_wise_ad)），零 JS 遍历；不支持 :has() 的浏览器自动跳过该段、老规则照常生效。', maintain: '失效时检查 injectCSS() 中「百度搜索」分支的选择器；对照百度前端源码中广告容器的 class 命名（多为 ec_/new-pmd 前缀）逐一补齐。', risk: '关闭后百度全站广告恢复；该规则命中较保守，一般不会误伤正常搜索结果。' },
    contentBlock: { title: '关键词/网址内容屏蔽', effect: '按你设定的关键词/网址统一屏蔽搜索结果与社区内容（具体覆盖清单见更新日志）。总开关定位：关闭后下方「屏蔽这些网址 / 屏蔽这些关键词」两份名单都不生效。', impl: '各 process* 经 ncContentBlock(cfg) 统一判定；名单在「名单管理 → ③ 内容级」维护 pingbikw / pingbiurl，与本开关同卡。站点级例外走 siteOverrides（本行右侧「仅本站」按钮）。', maintain: '失效多为关键词库过时，在「名单管理 → ③ 内容级」页维护即可。', risk: '关键词过短或过于通用会误删正常结果，建议至少 2 字且具区分度。若只想在部分站点屏蔽，可用本行右侧「仅本站」按钮逐站控制。' },
    baidulianjie: { title: '链接优化', effect: '跳过百度结果跳转链接（baidu.com/link?），直达真实网址，避免中间页跟踪。', impl: 'processBaiduResults 对 baidu.com/link? 链接发 GM_xmlhttpRequest 解析真实 URL，重写 a.href。', maintain: '若跳转解析失败，检查 GM_xmlhttpRequest 是否被 CSP 拦截，或真实地址提取正则 /URL=\'([^\']*)\'/。', risk: '个别站点真实 URL 含登录态参数，直链可能导致无法直接打开，关闭即可回退。' },
    baidulogo: { title: '网站图标', effect: '在每个搜索结果标题前显示来源站点的 favicon 小图标，便于识别站点。', impl: 'insertFavicon() 用 inline-flex 容器插入 yandex favicon 接口返回的 16px 图标，不破坏标题布局。', maintain: '图标来自 favicon.yandex.net，若该接口失效可替换为 Google favicon 服务；逻辑见 insertFavicon()。', risk: '仅视觉增强，关闭不影响屏蔽；依赖第三方 favicon 服务，偶发个别站点图标缺失属正常。' },
    baiducss: { title: '卡片式美化', effect: '把百度搜索结果改为白底圆角卡片，hover 上浮高亮，阅读更清爽。', impl: 'injectSearchBeautifyCSS() 仅向结果容器注入背景/边框/圆角/阴影，零 padding 侵入，绝不改动内部标题摘要布局。', maintain: '若新版百度改了结果容器 class，在 injectSearchBeautifyCSS() 百度分支的选择器处追加新容器名。', risk: '纯视觉层，关闭即恢复原生样式；不影响任何屏蔽功能。' },
    baiduhot: { title: '隐藏热搜/AI栏', effect: '隐藏百度首页与结果页右侧热搜榜、AI 辅助侧边栏等干扰内容。', impl: 'updateBaiduHotClass() 在 html 上切换 adc-hide-baiduhot 类，CSS 隐藏 .hot-news-wrapper 等右侧栏元素；可实时开关无需刷新。', maintain: '失效时检查 injectCSS() 中 adc-hide-baiduhot 规则对应的选择器是否随百度改版变动。', risk: '关闭后右侧热搜榜恢复显示；若你更想看热搜，关闭此项即可。' },
    baidueye: { title: '护眼模式', effect: '全站护眼蒙版 + 20-20-20 休息提醒：multiply 暖色层覆盖整页让画面柔和（缓解纯白刺眼与高对比度疲劳），并每 20 分钟提醒你远眺一次。诚实说明：multiply 是「颜色相乘」视觉变换，不改变屏幕蓝光发射量——真正减少蓝光需 OS 级护眼模式（Windows Night Light / macOS Night Shift / 屏幕硬件护眼）；本脚本的真实作用是「视觉柔和 + 定时休息」——后者是科学共识最有效的护眼手段。', impl: 'bootCore 阶段3 调 applyEyeCare() 注入 <div id=nc-eye-overlay>（position:fixed;inset:0;z-index:2147483640;mix-blend-mode:multiply;），颜色=baidueyecolor、深浅=baidueyestrength；并启动 setInterval 每 20 分钟 zkToast 提示远眺（20-20-20 法则）。', maintain: '颜色「护眼色」、深浅「护眼强度」均在①组调整，即时生效、刷新无需重开；推荐同时开启 OS 级护眼模式（互补）。', risk: 'multiply 不反色（白×暖=暖、黑×任意=黑），视频仅变暖；休息提醒为非阻塞 toast，不打扰操作；本功能绝不声称「降蓝光」。' },
    baidueyeScheduleEnabled: { title: '护眼时间表', effect: '按固定时间段自动开关护眼模式：到「开始时间」自动开、到「结束时间」自动关（例：07:00 开、22:00 关，白天柔和些、睡前关掉不影响观感）。开启后由时间表接管，手动开关仍可临时覆盖，下一次跨过时间点会按表执行。', impl: 'applyEyeCare() 每次评估时先看 baidueyeScheduleEnabled：为真则取当前时:分与 baidueyeScheduleOn/Off 比较（支持跨零点，如 22:00 → 07:00），落在区间内即视为开启；时间表窗口与手动开关并联判定，不改写 baidueye 本身。', maintain: '时间按本机 24 小时制 HH:MM 解析，填错格式会退化为「不自动」。跨零点场景（如 20:00–06:00）直接按起止填即可，无需分两段。', risk: '纯自动化开关，不改变护眼效果本身；若发现夜里仍开着，检查起止时间是否写成反序（应 开始 < 结束，跨零点除外）。' },
    baidueyeScheduleOn: { title: '护眼开始时间', effect: '护眼模式每天自动开启的时间点（24 小时制 HH:MM）。', impl: '被 applyEyeCare() 的时间表判定读取，与结束时间组成区间。', maintain: '只填 HH:MM，例如 07:00；不填或格式错误则该次判定跳过。', risk: '仅影响自动开启时刻，手动点开关仍立即生效。' },
    baidueyeScheduleOff: { title: '护眼结束时间', effect: '护眼模式每天自动关闭的时间点（24 小时制 HH:MM）。小于开始时间表示跨零点（如 20:00 开、06:00 关）。', impl: '同上，与开始时间组成区间。', maintain: '跨零点写法：开始 20:00、结束 06:00，不需要拆成两段。', risk: '写反且非跨零点时会导致区间不成立（即不自动开），按 HH:MM 检查即可。' },
    baidueyeSunAuto: { title: '日出日落自动开关', effect: '按日出日落自动开关护眼模式：日落后自动开、日出后自动关，跟着天色走，不用每天调时间表。', impl: 'ncSunTimes() 用 NOAA 简化太阳位置算法按经纬度算当日日出/日落（本机分钟数），ncEyeSunAutoActive() 判定当前是否夜间；applyEyeCare() 把夜间判定与手动开关、时间表并联；每分钟轮询一次（与时间表共用 eyecare-schedule 轮询）。', maintain: '经纬度填十进制（纬度 -90~90、经度 -180~180）；留空时按本机时区查表估算（覆盖新加坡/上海/台北/香港/东京等 16 个时区），查不到则退化为 18:30–06:30 夜间窗口。极昼/极夜地区按极昼（常关）/极夜（常开）处理。', risk: '纯自动化开关，不改变护眼效果本身；时区估算只是近似值，与真实日出日落可能差十几分钟，介意请填精确经纬度。' },
    baidueyeLat: { title: '纬度（日出日落）', effect: '日出日落计算用的纬度，十进制。', impl: 'ncEyeSunLatLon() 读取本值（与经度成对），非法或留空则按本机时区估算。', maintain: '只填数字，如 31.23；范围 -90~90，越界按留空处理。', risk: '仅影响自动开关时刻，填错不会导致护眼常开/常关（会退化为时区估算）。' },
    baidueyeLon: { title: '经度（日出日落）', effect: '日出日落计算用的经度，十进制。', impl: '同纬度，与纬度成对被 ncEyeSunLatLon() 读取。', maintain: '只填数字，如 121.47；范围 -180~180，越界按留空处理。', risk: '仅影响自动开关时刻，填错不会导致护眼常开/常关（会退化为时区估算）。' },
    baidueyeFade: { title: '渐变过渡', effect: '护眼开关时色温/透明度 0.6 秒平滑过渡，不刺眼。', impl: 'applyEyeCare() 在蒙版上挂 transition: background .6s ease, opacity .6s ease；新建蒙版从透明淡入，关闭时先淡出 0.65 秒再移除节点。3C：系统开了「减弱动态效果」（prefers-reduced-motion: reduce，Media Queries L5）时自动跳过这段过渡、蒙版立即出现/消失，护眼效果本身不变。', maintain: '只影响过渡动画，不影响护眼效果本身；嫌慢就关掉。', risk: '关闭瞬间仍有 0.65 秒淡出，属正常过渡；系统「减弱动态效果」下过渡自动取消（不再按 0.6 秒执行）。' },
    baidueyerest: { title: '护眼休息提醒', effect: '开启后每 20 分钟弹一次轻提示，提醒你把视线移到 6 米外约 20 秒（20-20-20 法则）。这是护眼功能里唯一有科学共识的部分：缓解睫状肌紧张，比调色更有效。', impl: 'applyEyeCare() 内起 setInterval（20 分钟）调 zkToast 弹提示；关闭该开关即清掉定时器，不再打扰。', maintain: '若嫌提醒频繁，关掉本项即可；它与「护眼模式」是两条独立线——不开护眼蒙版也能单独用提醒。', risk: '纯提醒，不改变页面渲染；提示为非阻塞 toast，不影响操作。' },
    baidumenu: { title: '快捷入口', effect: '在百度页面右上角显示「⚙️ 控制面板」入口，一键打开设置。', impl: '启动时在 span[name="tj_settingicon"] 旁插入入口链接，点击调用 openSettings()。', maintain: '失效多为百度顶栏 DOM 结构改动，调整 processStartup 中的插入锚点选择器。', risk: '仅入口按钮，关闭不影响任何功能，只是少一个快捷打开面板的方式。' },
    videoSpeed: { title: '视频倍速', effect: '给全站 <video> 设定统一播放倍速，范围 0.1x~16x，1x 位于滑块正中间：左滑调慢（适合慢放学习）、右滑调快（适合刷课赶进度）。右侧「1x」按钮一键回到正常倍速。', impl: '滑块是 0~100 的分段指数刻度：左半 0.1x→1x、右半 1x→16x，两端各自等比，因此 1x 精确落在 50（线性刻度下 0.1x~1x 会被挤成一小段、极难拖准，这也是必须配一个「1x」复位按钮的原因）。拖动时通过 ncVideoSpeedToSpeed() 换算后直接写 video.playbackRate（含穿透 shadow DOM 的播放器），松手才落盘。', maintain: '站点自行改 playbackRate（如播放器记忆倍速）会覆盖脚本值，刷新或再拖动一次即可夺回；若某站点视频完全不响应，检查是否被「暂停名单」跳过。', risk: '极端倍速（>8x）部分站点可能音画不同步或直接拒绝播放；听不清内容时点右侧「1x」按钮即可恢复。' },
    videoSpeedFloat: { title: '视频倍速悬浮球', effect: '自动识别当前页面是否在播放视频：一旦检测到 <video>，就在页面角落显示一个可拖动的小球，点开即可调倍速、切静默播放、一键恢复 1x；没有视频的页面自动隐藏，不打扰浏览。', impl: 'ncInitVideoFloat() 在页面内建 #nc-video-float（独立于设置面板的常驻浮层），位置拖到哪记到哪（独立 GM key nc_videofloat_pos，不写进 allconfig）；页面无 <video> 时整球 display:none，用 MutationObserver 感知懒加载/切换视频源。', maintain: '小球被某些站点全屏播放器盖住时，可把小球拖到画面外区域；若完全找不到，检查本开关是否被关掉（关掉即移除节点）。', risk: '拖到页面边缘会贴边停住（已做边界钳制），不会跑出可视区；纯 UI 浮层，不影响任何净化功能。' },
    videoPip: { title: '视频画中画', effect: '页面有视频时在角落显示「画中画」按钮，点按把正在播放的视频切入画中画小窗，再点退出。', impl: 'ncInitVideoEnhance() 在页面内建 #nc-video-enhance 浮动条（独立于倍速悬浮球），按钮调 video.requestPictureInPicture()；已在画中画时再点则 exitPictureInPicture()。', maintain: '按钮不显示时检查本开关与页面是否有 <video>；部分站点（如 DRM 视频）浏览器会拒绝画中画，属平台限制。', risk: '纯 UI 动作，不改视频内容；画中画小窗由浏览器控制，关闭小窗即恢复。' },
    videoLoop: { title: '视频循环播放', effect: '全站视频播完自动重播，适合循环听歌/看教学片段。', impl: 'ncApplyVideoLoop() 把当前所有 <video> 的 loop 置 true；ncInitVideoEnhanceRuntime() 用 MutationObserver 给后续动态插入的视频也补上。', maintain: '站点自己的循环按钮可能覆盖脚本值，刷新或重开本开关即可夺回；关闭后 loop 置 false。', risk: '循环会一直播下去，流量与电量注意；关闭即恢复。' },
    videoShot: { title: '视频截图', effect: '页面有视频时在角落显示「截图」按钮，点按把当前帧存为 PNG 下载。', impl: 'ncVideoEnhShot() 取首个有画面的视频，用 canvas drawImage 抓当前帧再 toBlob 下载（文件名 netclean-screenshot-<时间戳>.png）。3C 改为帧同步抓取：先调 video.requestVideoFrameCallback()（Chrome 83+/Safari 15.4+/Firefox 132+，MDN / web.dev 标准 API），等「新帧送达合成器」的回调再 drawImage，抓到的是刚呈现的那一帧，比旧做法「随手 drawImage 可能抓到上一帧」更准；暂停的视频不产生新帧、回调永远不来，所以 250ms 超时后自动兜底回直接抓帧，不支持该 API 的浏览器也直接走旧路径。', maintain: '截图按钮不出现时检查本开关与视频是否已加载出画面（readyState>=2）；截图空白多为视频尚未解出帧，等一秒再点。', risk: '跨域视频会污损画布导致 toBlob 失败，此时 toast 告知失败、不静默吞掉；截图只保存在本地，不上传。rVFC 回调最多比显示晚一个垂直同步间隔，不是严格逐帧同步保证。' },
    videoVolMemory: { title: '音量记忆', effect: '跨页记住上次音量：打开新页面/新视频时自动恢复上次调过的音量，不用每次重调。', impl: 'ncVideoVolBind() 监听各视频的 volumechange 事件，变化即写独立 GM key nc_video_volume_v1（不进 allconfig、不走云同步）；新视频出现时 ncVideoVolApply() 读回并设置 volume。', maintain: '音量存在独立 GM key 里，清油猴数据会丢；只记 volume，不记静音状态。', risk: '纯本地记忆，不上传任何数据；站点自己调音量会覆盖记忆值（下次 volumechange 即重新记忆）。' },
    kggoogleed: { title: 'Google 广告过滤', effect: '屏蔽 Google 搜索中的广告结果（含顶部/侧边购物广告）。', impl: 'injectCSS() Google 分支隐藏广告容器样式，MutationObserver 二次清理。3C 新增原生 :has() 关系规则（W3C Selectors Level 4）：含 adsbygoogle / googleads 广告单元的父容器由浏览器在样式层直接隐藏（如 div:has(> ins.adsbygoogle)），不用等 JS 遍历；思路借鉴 uBlock Origin 的 :has() 程序化过滤（GPLv3，仅借鉴思路、未复制代码），uBO 的 :has-text() 是非标准算子、需自带 JS 引擎，本脚本不移植那部分。', maintain: 'Google 广告容器 class 多变，失效时在 injectCSS() Google 分支补充新选择器。', risk: '关闭后恢复 Google 广告；命中保守，基本无误伤。' },
    googleAI: { title: '隐藏 AI 概述', effect: '隐藏 Google 搜索结果顶部的 AI Overview（AI 生成摘要）区块。', impl: 'injectCSS() 中 Google 分支隐藏 AI 概述容器（如 .YzCcne 等容器）。', maintain: 'Google 频繁改版 AI 概述样式，失效时更新 injectCSS() 中 googleAI 相关选择器。', risk: '关闭后恢复 AI 概述；不影响屏蔽，只是信息呈现差异。' },
    googlecss: { title: 'Google 美化', effect: '把 Google 搜索结果改为卡片式布局，hover 上浮高亮。', impl: 'injectSearchBeautifyCSS() 向 #rso div.g 注入卡片样式，零布局侵入。', maintain: '若 Google 改结果容器结构，在 injectSearchBeautifyCSS() Google 分支调整选择器。', risk: '纯视觉，关闭恢复原生；不影响屏蔽。' },
    kg360ed: { title: '360 广告过滤', effect: '屏蔽 360 搜索及子站的联盟广告。', impl: 'injectCSS() 360 分支隐藏广告容器，MutationObserver 二次清理。', maintain: '失效时在 injectCSS() 360 分支补充 360 广告容器选择器。', risk: '关闭恢复 360 广告；保守命中。' },
    so360css: { title: '360 卡片美化', effect: '把 360 搜索（so.com）结果改为白底圆角卡片，hover 上浮高亮，阅读更清爽。', impl: 'injectSearchBeautifyCSS() 仅向结果容器 #container 注入背景/边框/圆角/阴影，零 padding 侵入，绝不改动内部标题摘要布局。', maintain: '若 360 改了结果容器结构，在 injectSearchBeautifyCSS() 360 分支选择器处追加新容器名（当前命中 li.res-list）。', risk: '纯视觉层，关闭即恢复原生样式；不影响任何屏蔽功能。' },

    kgyandexed: { title: 'Yandex 广告过滤', effect: '屏蔽 Yandex 搜索中的广告结果（含赞助/购物广告）。', impl: 'injectCSS() Yandex 分支隐藏广告容器样式，processYandex 二次清理：隐藏 .serp-item 中含广告标记的推广条目。', maintain: 'Yandex 广告容器 class 多变，失效时在 injectCSS() Yandex 分支与 processYandex 补充新选择器。', risk: '关闭后恢复 Yandex 广告；命中保守。选择器为经验值，需浏览器实测确认。' },
    yandexcss: { title: 'Yandex 卡片美化', effect: '把 Yandex 搜索结果改为现代卡片式布局，hover 上浮高亮。', impl: 'injectSearchBeautifyCSS() 向结果容器 #search-result 注入卡片样式，零布局侵入。', maintain: '若 Yandex 改结果容器结构，在 injectSearchBeautifyCSS() Yandex 分支调整 .serp-item 选择器。', risk: '纯视觉，关闭恢复原生；不影响屏蔽。选择器为经验值，需浏览器实测确认。' },

    kgbinged: { title: 'Bing 广告过滤', effect: '屏蔽 Bing 搜索中的广告结果。', impl: 'injectCSS() Bing 分支隐藏 .b_ad 等广告容器，MutationObserver 二次清理。', maintain: '失效时在 injectCSS() Bing 分支补齐新广告选择器。', risk: '关闭恢复 Bing 广告；保守命中。' },
    bingAI: { title: '隐藏 Bing Copilot', effect: '隐藏 Bing 搜索页的 AI / Copilot 对话侧边栏与「深度搜索」区块，让结果页回归纯搜索列表。', impl: 'injectCSS() Bing 分支注入 #b_sydConvCont,#b_sydResults,.b_sydConv,.cib-serp-main,.b_deep 的隐藏规则；processBing 再对同组选择器做 remove() 二次清理。', maintain: '微软频繁改版 Copilot 容器名，失效时同步更新 injectCSS() 与 processBing 两处的同一组选择器。', risk: '关闭后 Copilot 侧栏恢复；若你依赖 Bing AI 问答，保持关闭即可。' },
    bingcss: { title: 'Bing 美化', effect: '把 Bing 搜索结果改为卡片式布局，hover 上浮高亮。', impl: 'injectSearchBeautifyCSS() 向 #b_results li.b_algo 注入卡片样式。', maintain: '若 Bing 改结果结构，在 injectSearchBeautifyCSS() Bing 分支调整选择器。', risk: '纯视觉，关闭恢复原生；不影响屏蔽。' },
    kgzhihued: { title: '知乎广告 + 登录弹窗', effect: '过滤知乎信息流/回答中的广告，并关闭强制登录弹窗。', impl: 'processZhihu 隐藏广告卡片并移除登录弹窗 DOM，必要时重定向到登录页避开拦截。', maintain: '失效时在 processZhihu 中更新广告/弹窗选择器，或调整重定向逻辑。', risk: '关闭后知乎广告与登录弹窗恢复；拦截弹窗可能偶有遗漏仍弹出。' },
    zhihuLowQuality: { title: '知乎低质量回答过滤', effect: '隐藏低质量回答，让问题页只剩值得读的回答：短回答且低赞，或已被知乎折叠且低赞。顶部有恢复条，可一键恢复全部。', impl: 'ncApplyZhihuLowQuality() 遍历 .List-item，用 ncZhihuLowQualityShouldHide() 判定（正文长度 + 赞同数解析 + 折叠信号 + 保留名单），命中即 display:none 并打 data-nc-lq-hidden 标记；顶部插 #nc-zhihu-lq-bar 恢复条。', maintain: '阈值（最短字数/最少赞同）在同组调整；失效时先查知乎是否改了 .RichContent-inner / .VoteButton--up / .RichContent--collapsed 选择器。', risk: '保守规则：必须「短且低赞」或「已折叠且低赞」才隐藏，正常回答不会被误删；保留名单作者/关键词永不隐藏。隐藏是 display:none 不是删除，恢复条可随时找回。' },
    zhihuLQMinLen: { title: '最短字数', effect: '正文少于该字数才算「短回答」（默认 30 字），是低质量判定的长度门槛。', impl: 'ncZhihuLowQualityShouldHide() 取 .RichContent-inner 正文去空白后的长度与本值比较。', maintain: '只填数字；填得越大隐藏越严。', risk: '只影响长度门槛，单独改它不会直接隐藏任何回答（还需同时低赞）。' },
    zhihuLQMinUpvotes: { title: '最少赞同', effect: '赞同少于该数才算「低赞」（默认 5），是低质量判定的热度门槛。', impl: 'ncZhihuUpvotes() 从 .VoteButton--up 文本解析赞同数，支持「1.2万」「1.2k」换算。', maintain: '只填数字；填得越大隐藏越严。', risk: '只影响热度门槛，单独改它不会直接隐藏任何回答（还需同时短或已折叠）。' },
    zhihuLQHideFolded: { title: '隐藏已折叠回答', effect: '已被知乎折叠且低赞的回答也隐藏（默认关：折叠回答本身已被收起，隐藏只是让列表更干净）。', impl: 'ncZhihuIsFolded() 认 .RichContent--collapsed / 展开按钮 / 「已折叠」文本三类信号，再与低赞条件取交集。', maintain: '折叠信号认三类，知乎改版时在 ncZhihuIsFolded() 里补信号。', risk: '只对「已折叠且低赞」生效，高赞折叠回答不受影响；恢复条可一键找回。' },
    zhihuLQWhitelist: { title: '保留名单（作者/关键词）', effect: '作者名或正文命中保留名单的回答永不隐藏——用来保住你关注的作者与特定话题。', impl: 'ncZhihuLowQualityShouldHide() 先用 ncParseKwList() 解析本清单（支持 /正则/），命中即直接保留。', maintain: '换行/分号/逗号分隔；正则写 /…/ 或 /…/i，无效正则退化为纯文本匹配。', risk: '保留名单是「保留」不是「隐藏」，填错最多是少隐藏几条，不会误删。' },
    kgbilied: { title: 'B站广告过滤', effect: '过滤 B 站首页推广卡片、直播广告、小火箭广告等。', impl: 'injectCSS() B站分支 + processBilibili 双管齐下隐藏广告容器。', maintain: 'B站广告容器常改版，失效时在 injectCSS() B站分支与 processBilibili 补齐选择器。', risk: '关闭恢复 B站广告；保守命中，少有误伤。' },
    biliDanmaku: { title: 'B站弹幕过滤', effect: '按关键词/正则过滤 B站视频弹幕，屏蔽刷屏、剧透、引战弹幕。', impl: 'ncApplyBiliDanmakuFilter() 扫描 .bpx-player-dm / .danmaku-item 等 DOM 弹幕行，命中关键词清单即 display:none；processBilibili 在视频/番剧页每次重跑时覆盖新出现的弹幕行。', maintain: '关键词在下方「弹幕过滤词」里改；B站改弹幕容器 class 时更新 ncApplyBiliDanmakuFilter() 的选择器。', risk: '诚实说明：B站大部分弹幕画在 canvas 上，DOM 过滤够不着，Canvas 弹幕请配合 B站自带「弹幕屏蔽词」；DOM 弹幕行隐藏是 display:none，关开关即恢复。' },
    biliDanmakuKeywords: { title: '弹幕过滤词', effect: '弹幕过滤的关键词/正则清单：弹幕文本命中任一条即隐藏。', impl: 'ncParseKwList() 按换行/分号/逗号切分，形如 /…/ 或 /…/i 的条目当正则，无效正则退化为纯文本匹配。', maintain: '每行一个词；正则需包在斜杠里，如 /剧透.*/i。', risk: '只过滤弹幕文本，不碰视频与评论；关键词过宽（如单字「啊」）会误伤大量弹幕，建议用具体词或正则。' },
    kgbiliLogin: { title: '绕过登录限制', effect: '关闭 B站「请登录后观看」提示与登录弹窗，直接观看。', impl: 'processBilibili 隐藏登录遮罩并放行受限播放器。', maintain: 'B站调整登录策略时，在 processBilibili 登录绕过段更新处理。', risk: '部分番剧/会员内容仍受服务端限制无法绕过；属于灰色功能，平台严打时可能失效。' },
    kgbiliQuality: { title: '画质解锁', effect: '未登录状态解锁 B站 1080P 等高画质选项。', impl: 'installBilibiliPageHooks() 在 document-start 向页面世界注入脚本，同时 hook fetch/XHR：playurl 按 qn=80+try_look=1 重新 WBI 签名请求并归一化响应，player/wbi/v2 改写画质字段。', maintain: 'B站改播放器接口/WBI 签名时，在 installBilibiliPageHooks() 内调整接口匹配与签名字段映射。', risk: '依赖拦截 player API 与 WBI 签名，B站升级加密可能失效；属于灰色功能，不影响其他屏蔽。' },
    biliComments: { title: 'B站未登录评论', effect: '没登录也能看视频评论区：最热/最新切换、无限加载、子回复展开；只读，不发言、不点赞。', impl: 'ncBiliInitComments() 用免登录 view 接口取 aid，经页面世界 WBI 签名桥调 x/v2/reply/wbi/main。', maintain: 'B站改评论接口/WBI 字段时，在 ncBiliInitComments()/签名桥里调整；挂点 #comment/.comment-container/#commentapp。', risk: '只覆盖视频页，番剧/动态/专栏/空间评论暂不支持；B站限流（-352）或 UP 主关评论（12061）时会显示原因；登录后不启动。' },
    biliNoPause: { title: 'B站防自动暂停', effect: '未登录播着播着被暂停、弹登录窗的问题，拦住它；你自己点的暂停照常生效。', impl: '页面世界分支：拦 miniLogin 脚本挂载，getMediaInfo 恒报 absolutePlayTime: 0，pause 只放行 800ms 内有真实操作的调用。', maintain: 'B站换检测手段时，在防暂停分支调整拦截点；全屏长按倍速与个人空间风控是已知薄弱点。', risk: '灰色功能，B站升级检测可能周期性失效；播完（ended）不受影响，不会跳回开头重播。' },
    biliHomeRefresh: { title: 'B站首页刷新免登录', effect: '未登录时首页下拉刷新不再被要求登录，继续刷推荐。', impl: 'fetch 拦截里：请求 top/feed/rcmd 前先删 buvid3 cookie。', maintain: 'B站换推荐接口时，在首页刷新分支更新接口名。', risk: '只影响首页推荐流；删 cookie 可能让推荐变少，可接受。' },
    biliLiveQuality: { title: 'B站直播最高画质', effect: '进直播间自动切到最高画质；你手动换过画质后，5 分钟内不再自动干预。', impl: '直播分支：每秒看 livePlayer.getPlayerInfo()，不是 qualityCandidates[0] 就调 switchQuality 切过去；切完 10 秒内不再动，一局内最多干预 3 次。', maintain: 'B站改直播播放器接口时，在直播分支调整。', risk: '需要登录；4K 直播吃带宽，切到最高后卡顿请手动降画质（5 分钟内不会再自动切回去）。' },
    biliMobile: { title: 'B站移动端优化', effect: '手机网页端：去掉登录催促和下载 App 横幅，恢复倍速按钮。', impl: 'injectCSS() B站移动端分支隐藏 m-nav-openapp / fixed-openapp / openapp-dialog 等横幅，强制显示 .gsl-control-btn-speed。', maintain: 'm 站改版时，在 injectCSS() 移动端分支补。', risk: '轻量清理：简介/选集/评论重建不在本轮；m 站偶尔跳登录页是 B站侧问题。' },
    kgdoubaned: { title: '豆瓣广告 + 登录墙', effect: '过滤豆瓣广告并关闭强制登录弹窗，正常浏览小组/电影。', impl: 'processDouban 隐藏广告与登录遮罩 DOM。', maintain: '失效时在 processDouban 更新广告/弹窗选择器。', risk: '关闭后广告与登录墙恢复；部分深度内容仍需登录属平台限制。' },
    kgweiboed: { title: '微博广告过滤', effect: '过滤微博信息流中的推广/广告微博。', impl: 'processWeibo 识别并隐藏含「推荐/广告」标记的微博卡片。', maintain: '失效时在 processWeibo 更新广告识别规则或容器选择器。', risk: '关闭恢复微博广告；算法推荐广告偶有漏网。' },
    weiboTimeline: { title: '微博时间线清理', effect: '清理微博时间线：过滤推广/广告与重复推荐内容，让信息流只剩正常微博。', impl: 'ncApplyWeiboTimeline() 遍历 .vue-recycle-scroller__item-view：推广由 ncWeiboIsPromo() 认徽章/广告容器，去重按正文归一化（去空白后前 120 字）判同文、首条保留；命中即 display:none 并打 data-nc-wb-hidden 标记。', maintain: '两个子开关可单独开关推广/去重；微博改信息流容器 class 时更新 ncApplyWeiboTimeline() 的选择器。', risk: '去重按正文判同文，同一文案的转发会被视为重复而隐藏后续条；隐藏是 display:none，关开关即恢复全部。' },
    weiboTimelineHidePromo: { title: '过滤推广/广告', effect: '隐藏带「推广 / 广告 / 热推」徽章或广告容器的微博。', impl: 'ncWeiboIsPromo() 只认徽章叶节点（文本恰为 推广/广告/热推）或广告容器选择器，不按正文关键词判定。', maintain: '微博改徽章文案/容器时在 ncWeiboIsPromo() 里补信号。', risk: '只认徽章与容器，正文里出现「推广」二字不会误杀；漏网的推广可再叠加关键词屏蔽。' },
    weiboTimelineHideDup: { title: '过滤重复推荐', effect: '隐藏与前面已出现微博正文相同的重复推荐（首条保留）。', impl: 'ncWeiboNormText() 把正文去空白后取前 120 字当键，NC_WEIBO_SEEN 集合记已见键，后续同键即隐藏。', maintain: '集合只活在当前页，刷新即清空重记；微博改正文容器时更新 ncApplyWeiboTimeline() 的取文选择器。', risk: '同一文案的多次转发会被当重复隐藏；关掉本项即只留推广过滤。' },
    kgweibomv: { title: '微博视频下载', effect: '在微博视频旁添加下载按钮，跳转到解析站下载。', impl: 'processWeibo 注入下载入口，点击后打开第三方解析站并回填视频地址。', maintain: '解析站地址变化时，在 processWeibo 视频下载段更新站点列表。', risk: '依赖第三方解析站可用性；下载需自备网络环境，属辅助功能。' },
    ytpRotate: { title: 'YouTube 视频旋转/翻转', effect: '在 YouTube 播放器控制栏（含 Shorts）嵌入旋转、翻转、填充工具栏，可把竖屏/横屏视频任意旋转 90°、水平/垂直翻转、填充全屏；并支持右键菜单与快捷键（Alt+Shift+R/F/H/V）。', impl: 'initYoutubeRotate() 把视频元素的 transform 写入 CSS 变量（--ytp-r-tf）并加过渡动画；普通视频克隆设置按钮嵌入 ytp-right-controls，Shorts 嵌入原生 #right-controls；全局 MutationObserver + yt-navigate-finish + 5s 兜底轮询 + Shorts 自愈走 IntersectionObserver（reel 可见才修按钮，极老浏览器才用 2s 轮询兜底）保证按钮在 SPA 导航/滚动切视频时不丢失；旋转偏好存 localStorage（ytp-rotate-state）。', maintain: '失效时优先检查 SELECTORS 常量里的 YT DOM 选择器（如 .html5-video-player、#right-controls、ytd-reel-video-renderer 是否改名）；按钮不显示通常是对应的容器没找到，在 _findShortsRightControls / _addNormalButton 处断点排查。', risk: '属于视觉增强，关闭后仅移除工具栏、不影响广告屏蔽等其他功能；transform 覆盖视频原生变换，极少数页面特效视频可能显示异常，关闭即可恢复；依赖 YouTube 前端结构，改版时需同步更新选择器。' },
    kgyoued: { title: '视频平台广告过滤（YouTube / 优酷 / 腾讯）', effect: '自动跳过 / 加速 YouTube、优酷、腾讯视频三家平台的贴片广告，并移除广告元素（同一开关同时覆盖三家）。', impl: 'processYoutube / processYouku / processTencentVideo 各自智能轮询检测广告按钮并点击跳过；检测到广告时加速 playbackRate；同时移除广告 DOM。', maintain: '三家平台频繁改广告结构，失效时需分别在 processYoutube / processYouku / processTencentVideo 更新按钮与 skip 选择器及轮询逻辑。', risk: '关闭后三家广告一起恢复；加速播放可能短暂影响观看体验；依赖页面脚本，偶有漏跳。' },
    kgyoumv: { title: 'YouTube 视频下载', effect: '在 YouTube 播放页（普通视频与 Shorts）播放器工具栏添加下载按钮，点击直接跳转到设置页所选下载站并预填视频链接。', impl: 'initYoutubeRotate 工具栏注入下载按钮，handler 调用 openVideoDownloader(location.href)，按配置站点模板把 {url} 替换为编码后的视频链接后 window.open。', maintain: '下载站地址/模板在设置页「视频下载」分组维护；跳转后自动填入由 processVideoDownloader 处理。', risk: '依赖第三方解析站；下载需自备网络环境。' },
    kgtwied: { title: 'Twitter 广告过滤', effect: '隐藏 Twitter/X 中的推广推文。', impl: 'processTwitter 识别含「推荐/推广/Promoted/Ad」标记的推文并隐藏。', maintain: '失效时在 processTwitter 更新推广识别规则。', risk: '关闭恢复推广推文；算法推广偶有漏网。' },
    kgtwimv: { title: 'Twitter 视频下载', effect: '在推文视频旁添加下载按钮，跳转到解析站。', impl: 'processTwitter 注入下载入口，点击打开第三方解析站。', maintain: '解析站地址变化时，在 processTwitter 视频下载段更新站点。', risk: '依赖第三方解析站；下载需自备网络环境。' },
    csdnAd: { title: 'CSDN 广告过滤', effect: '去除 CSDN 文章页与列表的广告、登录弹窗。', impl: 'injectCSS() CSDN 分支 + processCSDN 双重隐藏广告与弹窗。', maintain: '失效时在 injectCSS() CSDN 分支与 processCSDN 补齐选择器。', risk: '关闭恢复 CSDN 广告；保守命中。' },
    csdnLink: { title: 'CSDN 外链直达', effect: '跳过 CSDN 外链重定向，直接打开目标网址。', impl: 'processCSDN 解析并改写外链 href，绕过中间跳转页。', maintain: '失效时检查 processCSDN 外链解析逻辑是否被 CSDN 改版影响。', risk: '个别需登录的外链可能仍需中转，关闭即回退。' },
    csdnExpand: { title: 'CSDN 自动展开', effect: '自动展开 CSDN 文章全文与折叠的代码块，免手动点击。', impl: 'processCSDN 自动点击「展开阅读」与代码块展开按钮。', maintain: '失效时在 processCSDN 更新展开按钮选择器。', risk: '关闭需手动展开；不影响屏蔽。' },
    csdnClean: { title: 'CSDN 纯净阅读', effect: '隐藏 CSDN 侧边栏，文章居中，专注阅读。', impl: 'injectCSS() CSDN 分支隐藏侧栏与浮动元素，文章容器居中。', maintain: '失效时在 injectCSS() CSDN 分支调整布局选择器。', risk: '纯视觉，关闭恢复原始排版；不影响屏蔽。' },
    xhsclean: { title: '小红书广告清理', effect: '清理小红书信息流与笔记页中的推广（赞助）笔记、侧栏广告，并关闭强制登录弹窗。', impl: 'injectCSS() 小红书分支隐藏广告容器样式，processXHS 移除登录弹窗并对带「赞助」标记的 note-item 二次清理。', maintain: '失效时在 injectCSS() 小红书分支与 processXHS 更新广告/弹窗选择器。', risk: '关闭后广告与登录弹窗恢复；命中保守，一般无误伤正常笔记。' },
    juejinclean: { title: '掘金广告清理', effect: '清理掘金首页与文章列表中的推广卡片（含招聘、商业广告）。', impl: 'injectCSS() 掘金分支隐藏广告容器样式，processJuejin 对带广告标记的 .article-item/.entry-item 二次清理。', maintain: '失效时在 injectCSS() 掘金分支与 processJuejin 更新广告识别规则。', risk: '关闭后掘金广告恢复；命中保守。' },
    sfclean: { title: '思否广告清理', effect: '清理思否（SegmentFault）首页与问答页的推广广告位，并关闭登录弹窗。', impl: 'injectCSS() 思否分支隐藏广告容器样式，processSegmentfault 移除登录弹窗与广告卡片。', maintain: '失效时在 injectCSS() 思否分支与 processSegmentfault 更新选择器。', risk: '关闭后广告与登录弹窗恢复；命中保守。' },

    kgweixined: { title: '微信公号广告过滤', effect: '过滤微信公众文章里插入的广告与底部推广区域。', impl: 'processWeixin 隐藏文章内广告卡片与底部推广容器。', maintain: '失效时在 processWeixin 更新广告容器选择器。', risk: '关闭恢复公号广告；个别原生推广位可能漏过。' },
    pojieSignIn: { title: '吾爱破解自动签到', effect: '进入吾爱破解论坛后自动完成每日打卡签到，无需手动点击。', impl: 'process52pojie 用 MutationObserver 等签到入口链接（Discuz 任务 id=2）出现，找到后用隐藏 iframe 打开签到页完成打卡，并弹出完成提示。', maintain: '站点改版时主要调整两处：SIGN_TASK_ID（任务 ID）与 selector（入口链接规则）；逻辑集中在 process52pojie()。', risk: '依赖论坛“每日打卡”任务入口存在；若论坛改版移除该任务或改 URL 规则会失效；仅当开启时生效，关闭则不签到。' },
    darkMode: { title: '暗黑模式', effect: '全站通用暗色主题，夜间护眼；可与「护眼模式」蒙版叠加（暗色+暖色）。百度/Google/Bing 走精修配色，其余站点整页反色适配。', impl: 'applyDarkMode() 在 html 上加 adc-dark-mode 类；injectDarkModeCSS() 两级注入——精修站点用选择器重配色（含卡内文字对比度修复），其余站点用 filter:invert+hue-rotate 整页反色，媒体与脚本自身 UI 二次反转还原；已检测到深色站点自动跳过。3C 补上 color-scheme: dark（CSS Color Adjustment Module L1，W3C 标准属性）：旧做法只改作者样式，原生控件（下拉框 / 日期选择器 / 滚动条）仍亮白，声明后浏览器把这些 UA 控件也画成深色；不支持的浏览器直接忽略该声明。', maintain: '精修站点失效时检查 injectDarkModeCSS() 选择器；通用反色对个别 position:fixed 吸顶元素可能随页滚动。', risk: '整页反色为渲染级近似方案，个别半透明元素/含文字图片观感欠佳；关闭即恢复亮色。低端设备注意：整页 filter 反色会强制全页重绘、滚动可能掉帧，卡顿可只留精修站点暗色；反色本身无动画，系统「减弱动态效果」不直接改变它。' },
    cleanCopy: { title: '干净复制', effect: '复制文本 / 链接时自动去掉末尾的网站声明（本文链接 / 来源 / 作者 / 版权声明等）与 utm、spm 等追踪参数。', impl: 'initCleanCopy() 在 copy 捕获阶段调用 ncCleanCopiedText()，只改写 text/plain，HTML 保持原样。', maintain: '新增站点声明时在 ncCleanCopiedText 的 NC_COPY_SUFFIX 追加；新增追踪参数在 NC_COPY_TRACK 追加。', risk: '只删末尾整行声明，正文中间的声明不动；个别站点把声明写在末尾正文行内时可能漏过。关闭即回退。' },
    autoUnfold: { title: '通用自动展开', effect: '自动展开简书、知乎、B站专栏等站点的折叠内容（CSDN 仍由「CSDN 自动展开」负责）。', impl: 'processAutoUnfold() 按 AUTO_UNFOLD_SITES 站点表对折叠容器做 height / overflow / classList 处理，每个元素只处理一次；只展开，不删除正文容器。', maintain: '站点改版时在 AUTO_UNFOLD_SITES 对应条目更新选择器；表格集中维护，新增站点只需加一行。', risk: '默认关闭；个别站点的「收起」按钮可能被误触，或展开后排版变化。关闭即回退。' },
    linkBypass: { title: '外链直达', effect: '跳过 link.zhihu.com / link.juejin.cn / link.weibo.com 等外链中间页，直接打开目标网址。', impl: 'processLinkBypass() 读取 target / url / to 参数并 location.replace；仅在 link.* 域名生效，不会影响普通页面。', maintain: '新增中转站时在 processLinkBypass 的 host 判断与参数名里追加。', risk: '极少数必须经中转页鉴权的链接可能失败；关闭即回退。' },
    ldNewTab: { title: 'linux.do 标题新标签打开', effect: '点击 linux.do 话题列表标题时在新标签页打开，保留列表页位置。', impl: 'processLinuxDo() 给 .topic-list-item 的标题链接补 target=_blank rel=noopener。', maintain: 'Discourse 改版时更新标题链接选择器。', risk: '默认关闭；只改链接打开方式，不拦截点击。' },
    ldQuickShare: { title: 'linux.do 快捷分享', effect: 'linux.do 帖子页右下角显示「分享」按钮，一键复制标题 / 分类 / 标签 / 链接。', impl: 'processLinuxDo() 在 /t/ 帖子页挂一个悬浮按钮，点击时用 GM_setClipboard 复制；格式：标题 + 【分类】【标签】 + 链接。', maintain: 'Discourse 改版时更新 #topic-title / .badge-category__name / .discourse-tag 选择器。', risk: '默认关闭；按钮可忽略，不自动发请求。' },
    ldFloor: { title: 'linux.do 帖子内楼层号', effect: '在帖子页每个回复头部显示「N 楼」，楼主显示「楼主」，方便按楼层引用与定位。', impl: 'processLinuxDo() 遍历 article[id^="post_"] / .topic-post，读 data-post-number（或从 id=post_N 解析），在 .post-infos / .topic-meta-data 追加 .nc-ld-floor 徽章。', maintain: 'Discourse 改版时更新 article[id^="post_"] / .post-infos / .topic-meta-data 选择器；徽章带 .nc-ld-floor 类便于定位。', risk: '默认关闭；只读 DOM，不额外发请求；楼层号来自页面自带 data-post-number，不会算错。' },
    kgpingbis: { title: '被动去广告', effect: '通用算法分析并过滤绝大部分网页的悬浮/弹窗牛皮癣广告；作用范围可选：仅已知站点（默认，轻）/ 全站（更重，慎开）/ 关闭。', impl: 'passiveAdBlock() 扫描页面大面积图片/固定定位元素，按尺寸与占比判定广告并隐藏（display:none，保留节点，避免破坏站点框架的虚拟 DOM）。', maintain: '误隐藏或漏过时在 passiveAdBlock() 调整尺寸阈值与判定规则。', risk: '算法判定，偶尔可能误隐藏正常大图或浮层（如登录二维码）；如对某站误隐藏，可关闭或用白名单。' },
    kgpingbiiframe: { title: '禁用第三方 iframe', effect: '屏蔽来自其他域名的嵌入式框架，阻断大量联盟广告与跟踪。', impl: 'passiveAdBlock() 隐藏 src 指向非本站且不在白名单的 iframe（display:none，不删除节点）。', maintain: '误隐藏正常功能时在 passiveAdBlock() 的 safeIframes 白名单追加域名。', risk: '可能误隐藏正常嵌入内容（如支付、验证码、地图）；如某功能异常，优先关闭此项并加白名单。' },
    baidueyecolor: { title: '护眼色', effect: '护眼蒙版暖色底（multiply 叠加让画面更柔和）。诚实说明：multiply 是「颜色相乘」视觉变换，不改变屏幕蓝光发射量；预设的昏黄/暖色调参考 Kindle/Night Shift/f.lux 经典「夜览/纸张色」配色，营造舒适阅读氛围，绝非「滤蓝光」。', impl: 'applyEyeCare() 用 ncColorToRgba() 取该色 rgb + 护眼强度 alpha；mix-blend-mode:multiply 混合到全屏。', maintain: '①组提供 7 个预设暖色调色板（羊皮纸黄/暖黄/米黄/淡橄榄绿/暖橙/月光蓝/秋日米棕，参考 Kindle/Night Shift/f.lux 经典夜览配色）点一下即用，也可用取色器自定义。', risk: '仅颜色/强度偏好，无功能风险。' },
    baidueyestrength: { title: '护眼强度', effect: '护眼蒙版深浅：柔和(.16)/标准(.26)/增强(.38)。alpha 越大蒙版越不透明、画面越柔和（视觉柔和更强），但不改变屏幕蓝光发射量。', impl: 'applyEyeCare() 读 baidueyestrength 查 alphaMap 得 alpha；alpha 越大蒙版越不透明。', maintain: '①组下拉即时切换，无需刷新。', risk: '增强档在纯白页更明显，过暗可退回柔和。' },
    pingbiurl: { title: '③ 内容级 · 内容屏蔽（网址 / 关键词）', effect: '③ 内容级：只在搜索结果里生效。本卡顶部是总开关，下面挂两份名单（网址片段 / 关键词），任一命中即移除该结果条目；不影响整站运行。', impl: 'cfgPingbiurl() 供各站点处理器读取；_urlHit() 统一做 String(url).includes(条目) 判断。', maintain: '在「名单管理 → ③ 内容级」页直接添加/删除条目；逻辑入口为 cfgPingbiurl()，被 processBaidu / Google / Bing 等调用。', risk: '条目过短（<4 字）易误伤；建议填有区分度的域名片段。' },
    pingbikw: { title: '屏蔽这些关键词（搜索结果）', effect: '③ 内容级：只在搜索结果里生效。维护一份关键词名单，标题/摘要命中即被移除；不影响整站运行。', impl: 'cfgPingbikw() 供各站点处理器读取；_kwHit() 统一做 String(text).includes(条目) 判断。', maintain: '在「名单管理 → ③ 内容级」页直接添加/删除条目；逻辑入口为 cfgPingbikw()。', risk: '关键词过短（<2 字）或过于通用会大面积误删正常内容，请谨慎添加。' },
    shortcutPanel: { title: '打开控制面板快捷键', effect: 'Ctrl+Shift+A 一键打开脚本设置面板（控制面板）。', impl: '主脚本启动时在 document 上注册全局 keydown 监听，命中 Ctrl+Shift+A 即调用 openSettings() 打开面板。', maintain: '若快捷键被站点自身占用或失效，可直接点击页面右上角「⚙️ 控制面板」入口，或在油猴菜单点「⚙️ 控制面板」。', risk: '关闭后仅失去键盘打开方式，不影响任何屏蔽功能；极少数站点会抢占该组合键。' },
    shortcutPause: { title: '暂停/恢复快捷键', effect: 'Ctrl+Shift+P 全局暂停或恢复广告净化（页面顶栏会提示状态）。', impl: '同一全局 keydown 监听中命中 Ctrl+Shift+P，切换 BLOCKING_PAUSED 标志并弹出状态提示。', maintain: '暂停等效于白名单当前页；若快捷键无效，可用设置面板底部的「⏸️ 暂停全部」按钮。', risk: '暂停期间所有站点广告与美化全部停用，恢复后即生效；属临时开关，无持久副作用。' },
    shortcutYtp: { title: 'YouTube 旋转快捷键', effect: 'Alt+Shift+R/F/H/V 分别对视频执行旋转90°、填充全屏、水平翻转、垂直翻转（仅 YouTube）。', impl: 'initYoutubeRotate() 内注册 keydown 监听，命中组合键后对当前可见播放器调用对应变换函数。', maintain: '快捷键仅在 YouTube 且「视频旋转/翻转」总开关开启时生效；失效请检查 initYoutubeRotate 的 keydown 分支与 findActiveVideoCtx()。', risk: '仅作用于 YouTube 视频变换，关闭后工具栏按钮仍可用（鼠标点击），不影响广告屏蔽等其他功能。' },
    shortcutEsc: { title: '关闭面板快捷键', effect: '在控制面板内按 Esc 关闭面板；焦点回到打开面板前的位置。帮助弹层开着时，先按一次 Esc 关帮助，再按一次关面板。', impl: 'openSettings() 在 shadow root 与 document 上注册 keydown 监听，命中 Escape 即调 close()；close() 会清计时器、解绑监听并把焦点还给 _prevFocus。', maintain: 'Esc 不关闭时先看焦点是否在面板内（点过页面空白处会让焦点离开面板）；云备份/确认框等顶层弹窗开着时，Esc 先关它们。', risk: '仅关闭面板，不改任何设置；面板未保存的内容已随改随存，不会丢失。' },
    shortcutTab: { title: '面板内 Tab 焦点循环', effect: 'Tab / Shift+Tab 在面板内循环移动焦点，不会把焦点丢到面板背后的页面上去；打开面板时焦点默认落在关闭按钮上。', impl: 'shadow root 上的 keydown 监听拦截 Tab：焦点在首个可聚焦元素时 Shift+Tab 跳到末尾，在末尾时 Tab 跳回开头；打开后 30ms 把焦点放到 #zk-set-settings-close。', maintain: '焦点循环失效时检查 sr keydown 监听是否被其它脚本拦截；焦点还回逻辑在 close() 里读 _prevFocus。', risk: '纯键盘导航行为，不改设置；仅影响面板打开期间的焦点走向。' },
    haokanPauseAd: { title: '好看视频暂停广告屏蔽', effect: '自动关闭好看视频（haokan.baidu.com）播放时点击暂停弹出的联盟暂停广告（.lianmeng-pause），每次暂停都会即时关掉，避免反复弹出影响观看。', impl: 'initHaokanPauseAd() 在 haokan 域初始化：①注入 CSS 把 .lianmeng-pause 永久 display:none 兜底防闪烁；②MutationObserver 监听该广告容器出现或加上 -show 显示态时，即时点击官方关闭按钮 .mediago-pause-close，并强制移除显示态/隐藏兜底；③监听 <video> 的 pause 事件与 1.2s 自愈轮询双保险，确保每次暂停都关得掉。', maintain: '失效时检查三处选择器：广告容器 .lianmeng-pause、显示态类 -show、关闭按钮 .mediago-pause-close 是否被好看前端改名；逻辑集中在 initHaokanPauseAd()。', risk: '属于针对性屏蔽，关闭后好看视频暂停广告恢复弹出；仅作用于好看视频域名，不影响其他站点与脚本其余功能；CSS 隐藏层仅针对 .lianmeng-pause 广告容器，不会误伤正常播放控件。' },
    siteScopeList: { title: '① 站点级 · 生效范围', effect: '决定脚本在哪些站点运行，结构是「一个模式 + 一份名单」。全部站点 = 不限制；仅名单内生效 = 只处理名单内的站点，其余站点注入后秒退（近零开销）；名单内不生效 = 名单内站点整站暂停，不注入任何净化/美化/划词/验证码。', impl: '启动早期由 ncSiteScopeGate() 判定：模式为「名单内不生效」且命中名单 → ncMarkEarlyExit() 置早退标记；模式为「仅名单内生效」且不在名单、也不是内置已知站点 → 同样置早退标记，不做任何 DOM/CSS/Observer 工作。油猴 @match 是静态元数据、运行时不可改，故以「注入后早退」实现「域名内」而非真删 @match。', maintain: '名单按「当前域名包含该条目」匹配，填主域名即可覆盖子域（如 baidu.com）。三种添加方式：① 列表手动增删改；② 在上方把模式切为「名单内不生效」再填当前域名（刷新后生效）；③「导入预设敏感站点」补齐银行/支付/政务清单。均需刷新页面后生效。', risk: '选「仅名单内生效」后，不在名单的站点所有功能停用；选「名单内不生效」后，名单内站点广告会恢复。误配时改回「全部站点」即恢复。匹配为子串包含，短域名（如 gov.cn）会覆盖其所有子域。即使被暂停，油猴菜单仍保留「🔍 本页为什么没净化？」入口，页面右下角也会出现「本站已暂停」胶囊，可就地一键解封。' },
    captchaEnabled: { title: '启用验证码识别', effect: '开启后按「触发方式」自动识别并填充网页验证码（数英/算术/滑动）。默认关闭，按需开启。', impl: 'initCaptcha() 据此闸门初始化；关闭时整模块不加载、零开销。', maintain: '接口失效见各引擎说明；整页不识别先查本开关与油猴是否已启用脚本。', risk: '仅影响验证码自动填写；关闭后需手动输入。属绕过安全校验功能，请仅在合规场景使用。' },
    captchaTrigger: { title: '验证码触发方式', effect: '控制识别模块的常驻程度：手动（点按钮才扫，最省）/ 白名单站点（仅白名单自动）/ 全局常驻（全站扫描，最耗）。', impl: 'initCaptcha() 按此值决定：manual 仅挂浮动按钮、不观察者；whitelist 仅当 HOST 在 captchaWhitelist 时挂观察者+轮询；global 全站常驻观察者+1.5s 轮询。', maintain: '性能敏感者选 manual/whitelist；global 会全页 MutationObserver + 周期轮询，开销最大。', risk: 'global 模式对浏览器性能压力明显，默认 manual；白名单模式需先填「验证码自动启用站点」。' },
    netlog: { title: '外部请求（本次会话）', effect: '在「关于 → 本页体检」里列出本次会话脚本对外发过的所有请求去向：网站图标、百度跳转解析、翻译/词典、验证码识别、云同步/备份、图标本地化，每行给出去向域名、用途、次数、最后时间与对应开关状态。', impl: '各中心调用点发 GM_xmlhttpRequest 前记一行 ncNetLog(url, tag)（01-core 的 _ncNetLog，仅内存、不落盘，上限 40 条）；翻译/词典统一走 gmFetch 一个 choke 点，云同步统一走 ncCloudRequest + 两个 WebDAV 请求函数；renderDiag() 按域名+用途分组渲染。', maintain: '新增外部请求调用点时，须在发请求前补一行 ncNetLog，否则体检页看不到它；verify_netlog.js 会静态核对调用点数。', risk: '只读展示，不新增任何请求；日志只记域名与次数，不含请求内容与账号信息，刷新页面即清空。' },
    captchaEngine: { title: '识别引擎', effect: '数英/算术验证码的识别后端：自动（极速优先回退精准）/ 极速（免Token）/ 精准（需识别码）。', impl: 'recognizeText() 按引擎策略调用 recFast / recPrecise / recMath；自动模式极速失败再试精准。', maintain: '两个引擎都需在下方「极速/精准接口地址」自行填写服务地址；本脚本不内置任何第三方打码平台。任一方长期 5xx/超时即视为失效，换地址即可。', risk: '自动模式多一次网络往返；极速误识率高可切精准；未填接口地址时对应引擎直接跳过，不发起任何外部请求。' },
    captchaApiFast: { title: '极速接口地址', effect: '「极速」引擎调用的服务地址。留空则极速引擎直接跳过，不会向任何外部服务器上传验证码图片。', impl: 'recFast() 读取本项作为 base，拼 /identify_GeneralCAPTCHA 后 POST 图片 base64；未填写时立即返回，不发起请求。', maintain: '需自行搭建或选用可信的识别服务后填写，形如 https://your-server/ 。本脚本不内置、不推荐任何第三方打码平台。', risk: '填写即表示你信任该服务器：验证码图片会上传给它。请确认对方可信与合规后再启用；留空最安全。' },
    captchaApiPrecise: { title: '精准接口地址', effect: '「精准」引擎（含滑块）调用的服务地址。留空则精准引擎直接跳过，不会向任何外部服务器上传数据。', impl: 'recPrecise() 读取本项作为 base，拼 /hello 后 POST 图片与识别码；请求还会带上你的 idCard 与当前页面网址。', maintain: '需自行搭建或选用可信服务后填写，形如 https://your-server/ ；配合下方识别码使用。本脚本不内置任何第三方打码平台。', risk: '填写即表示你信任该服务器：验证码图片、你的识别码与当前网址都会发送。请确认可信与合规；留空最安全。' },
    captchaAutoFind: { title: '自动查找验证码', effect: '对无手动规则的网站，按属性关键词（code/captcha/yzm/验证码…）自动定位并填充。', impl: '扫描 img/canvas/div 背景图，结合宽高与可见性判定，再向上 4 层找输入框。', maintain: '规则见 HINTS 与 isCodeLike；网站改版漏识别时，用右键手动加规则更稳。', risk: '可能误判带 code 字样的普通图片；频繁误判可关闭或加黑名单。' },
    captchaShowHint: { title: '显示提示条', effect: '顶部提示条展示识别状态（识别中/完成/错误）。', impl: 'topNotice() 统一转发到全局 zkToast（top 变体），按文案自动选 ok/warn/err 配色，并以串行队列逐条播放，避免连续操作时提示互相覆盖。', maintain: '若提示被页面覆盖属 CSS 优先级问题，不影响功能。', risk: '仅视觉提示；关闭后无顶部提示但功能正常。' },
    captchaMathApi: { title: '算术接口地址', effect: '「算术验证码」（如 3+5=? 的图片）识别所需的接口地址。脚本不内置任何服务商，留空则算术图直接跳过、不上传任何内容。', impl: 'recMath() 从 cap().captchaMathApi 取地址，POST JSON：{ image: <base64>, type: "50100", token: <你的 Token> }，成功返回 { msg: "识别成功", data: { data: "答案" } }。未填地址时直接 resolve 空串并提示，不发请求。', maintain: '到 README「第三方服务」章节挑一个兼容上述协议的识别服务（或自建），把完整地址粘进来，再填同一服务给出的 Token。首次调用时管理器会询问「是否允许访问该域名」，选允许即可。', risk: '图片会上传到你填的那台服务器；地址与 Token 属个人凭证，勿外泄。不填 = 该能力关闭，普通验证码仍可由极速/精准引擎处理。' },
    siteScopeMode: { title: '生效范围模式', effect: '决定脚本在哪些站点运行，三种取值：全部站点（默认，不限制）/ 仅名单内生效（只有名单里的站点跑，其余注入后秒退，近零开销）/ 名单内不生效（名单里的站点整站暂停，适合银行、支付、政务、内网管理页）。', impl: '启动早期由 ncSiteScopeGate() 判定：except 且命中名单 → ncMarkEarlyExit()；only 且不在名单、也不是内置已知站点 → 同样早退。油猴 @match 是静态元数据、运行时改不了，所以用「注入后早退」实现整站停用。', maintain: '改动需刷新页面生效。误伤常用站点时改回「全部站点」即可；也可用每行右侧「仅本站」只影响单个功能，不必整站停。', risk: '选「名单内不生效」后，名单内站点所有功能（含划词、验证码、美化）全部停用；匹配是子串包含，填 gov.cn 这类短域名会覆盖其所有子域。' },
    captchaSlide: { title: '滑动验证码', effect: '启用滑动拼图与滑块行为验证码的自动识别与拖拽。', impl: '对带 big/small/move 结构的滑块，识别距离后用原生 MouseEvent 模拟人工拖拽。', maintain: '依赖「精准」引擎的接口地址与识别码（服务自选，见 README 第三方服务章节）；结构识别在 slideSolve / slideBehaviorSolve。', risk: '模拟拖拽有概率失败；部分站点有轨迹风控，失败请手动完成。需开启引擎=精准/自动且填识别码。' },
    captchaPreciseId: { title: '精准引擎识别码', effect: '精准引擎（支持滑块）所需的识别码，由你所选的接口服务方提供（位数见其说明）。', impl: '请求时作为 idCard 字段随「精准接口地址」一同发送。', maintain: '由你填写的精准接口服务方提供；未填则自动/精准模式跳过精准回退。本脚本不内置任何平台地址。', risk: '可向服务器标识你的配额；勿外泄。调试日志中已做掩码处理。' },
    captchaYunmaToken: { title: '算术验证码服务 Token', effect: '算术验证码（如「3+5=?」图片）识别所需的服务 Token —— 服务由你自选（多为按次计费的商业接口），脚本不内置任何服务商。', impl: '识别算术图时向你填写的接口发起请求并携带本 Token。', maintain: 'Token 失效或余额不足时顶部提示；在设置面板重填即可。', risk: '仅算术验证码需要；不填则算术图跳过识别。Token 属个人凭证，勿泄露。' },
    captchaYunmaDev: { title: '开发者标识（可选）', effect: '你所选识别服务后台的开发者标识，用于把识别调用归属到你的账号，便于在服务方后台查看调用与消耗统计。属可选项，不是识别成功的必要条件。', impl: 'recMath() 在构造请求体时读取本项；用户填写后才附加 developer_tag 字段，留空则请求体中不含该字段（而非传空字符串）。', maintain: '留空不影响功能，仅影响云码后台的调用归属统计（缺失时云码按「无归属」记账）。在设置面板「② 识别引擎与凭证」中填写或清空即可，改动刷新页面后生效。', risk: '需与「算术验证码服务 Token」配合使用；开启算术验证码识别时，验证码图片会上传至你填写的第三方服务完成识别。开发者标识属个人账号信息，勿外泄；如担心归属信息被关联，可留空。' },
    captchaWhitelist: { title: '验证码 · 自动扫描站点', effect: '② 验证码级：触发方式选「白名单站点」时，只有这些站点会自动扫描识别。仅作用于验证码模块，不影响广告净化等其他功能。', impl: 'initCaptcha() 的 whitelist 分支对条目做域名归一化（去掉 scheme/通配符/路径）后按 HOST.includes(主体) 决定是否挂载观察者，所以填完整 URL 或带 /* 也有效。', maintain: '例：example.com，或 https://www.example.com/、*.example.com 均可。留空则白名单模式无站点自动识别（仍可手动触发）。', risk: '仅控制验证码自动化的范围；填错只会让对应站不自动识别。' },
    captchaBlacklist: { title: '验证码 · 跳过识别站点', effect: '② 验证码级：URL 含其中字符串的网页将被跳过验证码识别，避免在无关页面反复出错打扰。仅作用于验证码模块。', impl: 'inBlacklist() 在识别前比对当前 URL，命中则直接跳过。', maintain: '在「名单管理 → ② 验证码级」页添加/删除条目即可。', risk: '仅影响验证码识别；误加会导致该站不识别，删除即恢复。' },
    adStats: { title: '广告拦截统计', effect: '统计并显示本次访问、今日、累计、以及当前站点已拦截的广告数量，并在「关于」页顶部生成数据看板：拦截来源占比扇形图 + 近 7 / 30 / 90 天趋势折线图 + 节省时间估算。', impl: '所有拦截点统一调用 ncBumpStats(n, kind) 单一入口，由它同时分发到三处：① STATS（会话计数，供角标与面板底部实时显示）② totalBlocked / siteBlocked[HOST]（跨会话累计）③ ncStatsDaily（按「YYYY-MM-DD」聚合的每日序列，含按来源维度的 k 拆分，仅保留最近 90 天）。看板图形全部用内联 SVG 自绘（扇形用 path 弧、折线用 polyline），不依赖任何外部图表库。', maintain: '关闭后不再扫描 DOM 统计（可略微降低开销），面板底部显示「统计已关闭」、「关于」页看板显示关闭提示；历史累计与按天序列仍完整保留，重新开启即继续累加。若发现看板数字与预期不符，先确认「adStats」与「adBadge」是否同时开启。', risk: '仅展示数据，不影响任何屏蔽功能。数据只写在本机油猴存储（独立 key adc_stats_daily_v1），不随配置同步上传，也不发往任何服务器。' },
    adBadge: { title: '右下角拦截计数角标', effect: '在页面右下角常驻一枚蓝色小盾牌，实时显示本次访问已拦截的广告数量；点击展开明细（本次访问 / 今日 / 累计 / 当前站点 / 已节省时间估算），并可一键打开设置面板。', impl: 'ncUpdateAdBadge() 读写 STATS.skippedAds / totalBlocked / siteBlocked[HOST]；各累加点通过 ncScheduleAdBadge() 以 requestAnimationFrame 合并刷新，避免连续拦截时频繁写 DOM。明细浮层 ncShowAdBadgeDetail() 额外从按天序列取「今日」并做节省时间换算。', maintain: '默认关闭（避免遮挡页面内容），在「性能与高级 → 统计与显示」开启或关闭，改动即时生效无需刷新。数据源为「广告拦截统计」同源数据；当该项关闭时数字不再增长。', risk: '仅在右下角叠加一个小胶囊，可随时关闭；与「本站已暂停」胶囊（#nc-paused-badge）互斥显示，不会重叠。暂停净化时不显示。' },
    selectionSearch: { title: '划词搜索总开关', effect: '选中网页任意文字即弹出工具条，可一键搜索 / 复制 / 翻译。默认开启。', impl: 'initSelectionSearch() 据此闸门初始化；关闭时整模块不加载、零开销。3C 新增 Intl.Segmenter 扩词（ECMA-402 国际化 API，Chrome 87+/Safari 14.1+/Firefox 125+，平台标准、无第三方代码）：中文没有空格，双击常只选中单个字，ncWordSegmentFor() 用 Segmenter 按语言习惯切出词边界，把 ≤12 字的短选区扩到整词再弹工具条；已是整词、跨词段或浏览器不支持时保持原选区不动。限制：Segmenter 的中文切词是按 Unicode 词边界规则的启发式结果、不是词典分词，专名/新词边界可能与语感不符，但扩出的仍是合法词段，不会扩到标点或空格里。', maintain: '整页不出现工具条先查本开关与油猴是否已启用脚本；修改后需刷新页面生效。', risk: '仅影响划词工具条；关闭后需手动复制搜索，不影响任何广告屏蔽。扩词会改动你当前的选区本身（与编辑器双击选词一致）。' },
    selSearchShowTranslate: { title: '显示翻译按钮', effect: '在划词工具条末尾显示「译」按钮，点按可对选中文字划词翻译。', impl: 'initSelectionSearch 依据 getScriptCfg().selSearchShowTranslate 决定是否插入翻译按钮。', maintain: '需先打开上方「启用划词搜索」总开关；刷新页面后生效。', risk: '仅控制按钮显隐；不影响搜索功能。' },
    selSearchTransAuto: { title: '自动翻译', effect: '划词后立即自动翻译，无需点「译」按钮（默认关闭以免打扰）。', impl: '本开关与「划词搜索 → 翻译设置」里的「自动翻译」是同一项（同读写 selSearchTrans.auto），两处任改一处即同步生效；划词完成后由 initSelectionSearch 判断该字段并调用 doTranslateAndShow()。', maintain: '若觉得自动弹出打扰，关闭本项改用手动点「译」。', risk: '仅影响翻译触发方式；开启会增加每次划词的翻译请求。' },
    selSearchAlwaysShowOpenLink: { title: '打开链接按钮常驻', effect: '无论选中内容是否像 URL，都在工具条最左侧显示「打开网站」按钮。', impl: 'showBar 中过滤引擎时，对 onlyURL 的 open 引擎跳过 looksLikeURL 判断并强制插入首位。', maintain: '若日常选中文本多为普通词汇而非网址，关闭本项可避免误点。', risk: '常驻时普通文字点该按钮会被浏览器当作搜索/失败地址处理。' },
    customSelectors: { title: '自定义选择器规则', effect: '给脚本"补一条隐藏规则"：填一段 CSS 选择器，命中的元素会被隐藏（display:none!important）。用途只有一个——某个网站改版后，内置规则没跟上，页面上还剩广告/横幅/登录浮层时，你可以自己补一刀，不用等我发新版。\n对你的实际价值：不会写代码也能用。最省事的做法是在页面上右键「检查」，选中讨厌的那块，复制它的 class（形如 ad-banner），回来填 .ad-banner 即可，保存后立刻生效。', impl: 'ncGetSelectorRules() 读 cfg.baidu.customSelectors → ncParseSelectorRules() 按分号/换行切成规则数组（裸选择器自动补 display:none!important，已带 { } 的完整规则原样使用）→ injectCSS() 注入到页面顶部 <style>，随站点重绘自动重挂。', maintain: '多条用分号或换行分隔：.ad-banner; #promo。也可以直接写完整规则：.box{display:none!important}。注意**不要填过宽的规则**（如 div、a、img），会把正文一起藏掉；只填能唯一定位到那块广告的 class 或 id。填错了清空输入框保存即可全部撤销。', risk: '规则是「全局生效」的（所有站点都注入），过于宽泛会误伤正常内容；若页面变空白，第一件事就是清空这里。复杂站点（动态类名）改版频繁，class 可能下次变化，需重新取。' },
    selTheme: { title: '工具栏主题', effect: '划词工具条的主题：深色 / 浅色 / 跟随系统 / 跟随时间。与下面「翻译面板外观」相互独立——翻译面板默认跟随这里，也可以单独固定深浅。', impl: 'applyThemeLive() 把主题映射为 CSS 变量（--sh-bg-rgb / --sh-text / --sh-border / --sh-opacity / --sh-blur）写入 :root；翻译面板另有一组 --tr-*，未设置时自动回落到 --sh-*。切换控制面板明暗时若两者不一致，会询问是否一起跟随（可勾「不再提示」）。', maintain: '选「跟随时间」按 6:00–18:00 为浅色、其余深色自动切换；改完即时生效，下方有实时预览可对照，不必来回开关面板。/ 若发现「面板是深色、划词条还是浅色」，说明这里被单独设成了固定值，选「跟随」或手动改一致即可。', risk: '纯外观，关闭不影响功能。' },
    selOpacity: { title: '工具栏透明度', effect: '划词工具条的背景透明度：0% = 完全不透明（实心），100% = 完全透明（只剩字）。**越高越透明**，与直觉一致。翻译面板有自己的一项，默认跟随这里的视觉风格但可单独调。', impl: '配置直接存透明度（0 = 不透明，1 = 全透明）；旧版本遗留的 alpha 存储（1 = 不透明）会在加载时自动迁移翻转，老用户无需手动处理。滑块显示值 = 透明度 × 100（ncAlphaToTrans），保存时除回 100（ncTransToAlpha）；渲染按 alpha = 1 − 透明度 写入 --sh-opacity，作用于 #sh-bar / #sh-trans 背景。', maintain: '拖动即时生效，上方预览实时同步；透明度拉到 90% 以上背景几乎消失、文字可能看不清，建议 20%~60%。', risk: '纯外观偏好；极端值只影响可读性，不影响任何功能。' },
    selGlass: { title: '毛玻璃效果', effect: '给工具条 / 面板背景加背景模糊（backdrop-filter），更现代通透。', impl: '开启时 --sh-blur 设为 12px，关闭时为 0。', maintain: '低端设备或老浏览器可能卡顿 / 不支持，关闭即可。', risk: '视觉增强；个别浏览器不支持时自动忽略模糊，不影响使用。' },
    selTransEngine: { title: '翻译引擎', effect: '划词翻译后端：iciba 词典（免费免密钥，推荐）/ MyMemory（免费免密钥，国内直连）/ Google（免费，海外推荐）/ DeepL（需密钥）/ 百度翻译（需 AppID+密钥）/ 自定义 API。', impl: 'translateWith() 按此值路由到对应翻译函数；iciba 引擎查不到（短语/未收录词）时自动用 Google 与 MyMemory 双引擎竞速兜底，谁先返回用谁（国内 MyMemory 快、海外 Google 快）。', maintain: 'iciba 仅查词典（单词给音标/释义，短语自动走兜底）；DeepL/百度需在下方填密钥；自定义支持 {q}{tl}{key} 占位符；MyMemory 免费额度约 5000 字符/天/IP。若某引擎报错，优先检查网络是否可达该服务，或换用其他引擎。', risk: '划词翻译会把选中的文字发送给你所选的翻译服务商（iciba / Google / MyMemory / DeepL / 百度等第三方），请勿翻译敏感信息。免费引擎无需配置；填错密钥会导致对应引擎失败，改回 iciba 即可；MyMemory 超额当天会退化到 Google 或报错。' },
    selTransAuto: { title: '自动翻译（翻译设置）', effect: '开启后在翻译面板打开时自动执行一次翻译，省去点按钮。', impl: 'showTransPanel 末尾依据 tr.auto 自动调用 doTranslateAndShow()。', maintain: '与总开关里的「自动翻译」联动；不想自动翻可关闭。', risk: '仅影响翻译触发；增加翻译请求次数。' },
    selTransTarget: { title: '目标语言', effect: '关闭「自动目标语言」时，固定把选中文字翻译到此语言（中/英/日/韩/法）。', impl: 'doTranslateAndShow 的 target 参数取值；forceAutoTarget 关闭时生效。', maintain: '一般保持「自动目标语言」开启即可自动判断中↔英；需要固定目标时再改本项。', risk: '纯偏好，无功能风险。' },
    selForceAutoTarget: { title: '自动目标语言', effect: '开启后按源文自动判断：中文→英、英文→中，其余保持自动检测。', impl: 'doTranslateAndShow 里依据源语言切换 target。', maintain: '想固定目标语言就关闭本项并在上方选「目标语言」。', risk: '纯偏好，无功能风险。' },
    selProxy: { title: 'CORS 代理前缀（兜底）', effect: '为翻译请求套一层 CORS 代理，用于国内访问 Google / 自定义 API 被墙的场景。留空即可。', impl: 'gmFetch 检测到 proxyUrl 后，把目标 URL 按 {u} 占位符或 ?url= 拼接到代理前。', maintain: '仅当翻译报错「网络错误 / 代理错误」时填写；填错代理反而会导致所有翻译失败。', risk: '留空不影响；填了错误代理会让翻译全部走不通，请确认代理可用。' },
    cloudSync: { title: '云端配置同步', effect: '把你的脚本配置（开关状态、过滤名单、白名单等）备份到你自己的云盘，换设备时一键恢复。支持 WebDAV（坚果云 / Nextcloud 等）与 GitHub Gist 两种方式，均为可选。', impl: 'cloudSyncUp / cloudSyncDown 通过 WebDAV 或 Gist 接口读写一份 JSON 配置；开启「自动同步」后，本机改配置会在 3 秒后自动上传；启动时仅在「云端 modifiedAt 明显更新」时自动下载，本地缺少时间戳或本地不早于云端一律跳过（保护本地改动）。3C 新增 WebDAV 乐观并发（RFC 7232 ETag + If-Match；机制参考 @fiduswriter/dav 与 Super-Productivity webdav-api.ts，未复制代码）：下载时记下服务器给的强 ETag，上传时 If-Match 回传，云端已被另一台设备改过就回 412、本次上传拒绝静默覆盖并提示先下载合并；服务器不给 ETag 或标签是弱标签/带压缩后缀时，退化为无条件上传（旧行为）。Gist 走 GitHub API 的 SHA 机制，不在此列。', maintain: '数据只上传到你自己填写的服务器，脚本作者不接触任何数据。坚果云须用「应用密码」而非登录密码；可选「密码保护」用 AES-GCM 真加密（PBKDF2 10 万次派生密钥，浏览器原生 WebCrypto，不引库）：密文格式 enc2:，每次加密换随机 salt/iv，同一份配置两次上传密文也不同。老 XOR（enc:）备份仍能解出，下次上传静默升级为 enc2:。限制：加密需 HTTPS 安全上下文（HTTP 页面会拒绝上传以免明文同步）；密钥就是 WebDAV 密码，改密码后旧备份解不开，须先下载再改密码、重新上传。若自动同步失败，设置面板会显示「上次同步：失败（原因）」，本机改动不会丢失。', risk: '自动下载有覆盖保护：本地无时间戳 / 本地不早于云端时不覆盖；需要强制恢复时手动点「从云端下载」。Token / 密码请妥善保管。412 冲突时请先下载、确认无误再上传，否则对方的改动会被你的上传覆盖。' },
    configExport: { title: '本地配置导入 / 导出', effect: '把当前配置导出为 JSON 文件备份，或从 JSON 文件导入恢复（导入会覆盖当前配置，有二次确认）。', impl: '导出走 ncBuildExportPayload()：配置体按 key 排序后装进带 _nc 信封（app / schema / version / exportedAt）的 JSON；导入走 ncParseImported()：验信封、按迁移链升级旧 schema、未知键原样保留。3C 新增完整性校验（FNV-1a 32 位，Fowler–Noll–Vo 公有领域算法、无第三方代码）：导出时对规范序列化（键递归排序）的配置体算校验和写进 _nc.check，导入时重算比对，不一致即警告「文件可能损坏或被改动过」并请你核对关键开关；没有 check 的老文件直接跳过校验、不警告。校验和只是「发现损坏」，不是签名，防不住有意篡改。', maintain: '导出文件请妥善保存；导入前确认文件来自你自己的备份。校验失败时不要直接覆盖，先打开文件看一眼是否被改坏。', risk: '导入会覆盖当前配置（有二次确认）；想反悔可用「配置历史」回滚。校验失败仍可继续导入，但请先核对关键开关。' }
  };
    return _HELP;
  }

  const ZK_ICON_PATHS = {
    adblock: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    captcha: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3 21 2m-3 3 3 3m-6-1 2 2"/>',
    selsearch: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    videodl: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/>',
    perf: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z"/>',
    lists: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    shortcut: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8"/>',
    sync: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/>',
    about: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>'
  };
  function zkIconSvg(key) {
    const p = ZK_ICON_PATHS[key] || ZK_ICON_PATHS.about;
    return '<span class="zk-ic zk-set-cat-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg><i class="zk-ic-ring"></i></span>';
  }

  function zkThemeIconSvg() {
    return '<svg class="zk-thm-svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">'
      + '<defs><mask id="zk-thm-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">'
      + '<rect x="0" y="0" width="24" height="24" fill="#fff"/>'
      + '<circle class="zk-thm-cut" cx="25.5" cy="12" r="5.6" fill="#000"/>'
      + '</mask></defs>'
      + '<g class="zk-thm-rays" fill="currentColor">'
      + '<circle cx="12" cy="3.1" r="1.35"/><circle cx="17.29" cy="6.71" r="1.35"/><circle cx="20.9" cy="12" r="1.35"/><circle cx="17.29" cy="17.29" r="1.35"/>'
      + '<circle cx="12" cy="20.9" r="1.35"/><circle cx="6.71" cy="17.29" r="1.35"/><circle cx="3.1" cy="12" r="1.35"/><circle cx="6.71" cy="6.71" r="1.35"/>'
      + '</g>'
      + '<circle class="zk-thm-disc" cx="12" cy="12" r="6.2" fill="currentColor" mask="url(#zk-thm-mask)"/>'
      + '</svg>';
  }

  function zkGlyphSvg(){
    return '<svg class="zk-glyph" viewBox="61 -878 896 982" aria-hidden="true" focusable="false">'
      + '<g class="zk-glyph-jian">'+"<path d=\"M 327 -709 Q 340 -731 354 -749 Q 364 -761 350 -775 Q 313 -806 285 -803 Q 275 -800 276 -786 Q 289 -708 207 -612 Q 195 -600 173 -572 Q 166 -557 180 -562 Q 195 -563 214 -579 Q 277 -625 312 -684 Q 313 -687 315 -689 L 327 -709 Z\" style=\"--dx:448px;--dy:0px;--rot:7deg;--d:0ms\"/><path d=\"M 315 -689 Q 351 -673 413 -687 Q 446 -696 483 -704 Q 502 -708 504 -712 Q 511 -719 507 -726 Q 500 -736 475 -741 Q 456 -744 380 -718 Q 355 -712 327 -709 C 297 -706 287 -700 315 -689 Z\" style=\"--dx:-269px;--dy:247px;--rot:-31deg;--d:11ms\"/><path d=\"M 349 -608 Q 370 -592 392 -572 Q 405 -563 417 -564 Q 426 -565 429 -576 Q 432 -589 423 -612 Q 414 -634 342 -647 Q 329 -648 324 -647 Q 320 -643 322 -633 Q 326 -624 349 -608 Z\" style=\"--dx:38px;--dy:-436px;--rot:1deg;--d:22ms\"/><path d=\"M 621 -725 Q 621 -734 662 -803 Q 671 -816 655 -828 Q 610 -858 588 -850 Q 578 -847 581 -833 Q 600 -757 525 -643 Q 510 -628 488 -592 Q 481 -576 495 -582 Q 511 -586 531 -605 Q 580 -651 609 -702 L 621 -725 Z\" style=\"--dx:217px;--dy:283px;--rot:45deg;--d:33ms\"/><path d=\"M 609 -702 Q 661 -684 705 -696 Q 837 -730 840 -733 Q 849 -740 844 -749 Q 837 -759 808 -765 Q 778 -769 750 -757 Q 722 -747 692 -738 Q 658 -729 621 -725 C 591 -722 580 -711 609 -702 Z\" style=\"--dx:-463px;--dy:-82px;--rot:-11deg;--d:44ms\"/><path d=\"M 657 -627 Q 720 -584 730 -584 Q 739 -585 741 -596 Q 744 -608 734 -630 Q 728 -646 702 -654 Q 645 -667 632 -663 Q 628 -659 630 -649 Q 634 -642 657 -627 Z\" style=\"--dx:340px;--dy:-217px;--rot:34deg;--d:55ms\"/><path d=\"M 312 -521 Q 363 -458 385 -457 Q 398 -456 405 -474 Q 406 -487 397 -508 Q 387 -523 365 -531 Q 331 -546 317 -548 Q 307 -549 306 -538 Q 305 -529 312 -521 Z\" style=\"--dx:-126px;--dy:468px;--rot:-51deg;--d:66ms\"/><path d=\"M 223 -478 Q 251 -415 238 -217 Q 205 -49 212 -31 Q 218 -9 229 3 Q 239 18 250 3 Q 280 -30 282 -152 Q 282 -366 298 -446 Q 299 -464 284 -473 Q 262 -492 235 -501 Q 225 -502 219 -494 Q 216 -490 223 -478 Z\" style=\"--dx:-208px;--dy:-399px;--rot:-32deg;--d:77ms\"/><path d=\"M 495 -509 Q 479 -509 483 -499 Q 490 -487 512 -477 Q 525 -470 547 -474 Q 719 -531 732 -491 Q 736 -478 740 -446 Q 753 -277 744 -83 Q 743 -55 733 -47 Q 718 -38 653 -57 Q 637 -60 638 -51 Q 639 -44 651 -38 Q 709 7 740 42 Q 759 61 772 58 Q 784 55 794 28 Q 810 -15 809 -77 Q 794 -330 795 -424 Q 795 -461 806 -483 Q 818 -504 808 -515 Q 798 -528 753 -552 Q 732 -562 671 -542 Q 541 -515 495 -509 Z\" style=\"--dx:459px;--dy:167px;--rot:-41deg;--d:88ms\"/><path d=\"M 420 -378 Q 402 -391 382 -397 Q 375 -398 370 -391 Q 369 -387 374 -379 Q 405 -310 381 -188 Q 369 -178 379 -149 Q 386 -124 396 -114 Q 405 -104 412 -115 Q 419 -125 423 -143 L 428 -170 Q 428 -179 429 -249 L 429 -275 Q 429 -333 431 -352 C 432 -370 432 -370 420 -378 Z\" style=\"--dx:-428px;--dy:177px;--rot:-2deg;--d:99ms\"/><path d=\"M 541 -158 Q 565 -127 581 -98 Q 588 -83 597 -84 Q 610 -85 623 -111 Q 638 -141 633 -216 Q 624 -342 641 -363 Q 648 -373 641 -381 Q 628 -397 586 -416 Q 573 -423 560 -416 Q 530 -403 420 -378 C 391 -371 402 -346 431 -352 Q 465 -358 549 -377 Q 565 -380 575 -374 Q 596 -353 579 -183 L 579 -181 Q 575 -168 561 -173 C 532 -170 532 -170 541 -158 Z\" style=\"--dx:160px;--dy:-343px;--rot:-54deg;--d:110ms\"/><path d=\"M 429 -249 Q 490 -259 537 -266 Q 556 -270 549 -281 Q 539 -294 517 -297 Q 484 -300 429 -275 C 402 -263 399 -244 429 -249 Z\" style=\"--dx:164px;--dy:522px;--rot:56deg;--d:121ms\"/><path d=\"M 423 -143 Q 489 -153 541 -158 C 570 -161 570 -161 561 -173 Q 551 -188 529 -191 Q 496 -195 428 -170 C 400 -160 393 -139 423 -143 Z\" style=\"--dx:-318px;--dy:-184px;--rot:-7deg;--d:132ms\"/>"+'</g>'
      + '<g class="zk-glyph-fan">'+"<path d=\"M 267 -703 Q 282 -719 296 -737 L 308 -756 Q 323 -778 337 -797 Q 344 -807 334 -817 Q 301 -842 283 -840 Q 274 -839 276 -827 Q 285 -764 218 -690 Q 203 -677 197 -665 Q 190 -655 202 -657 Q 217 -660 254 -691 L 267 -703 Z\" style=\"--dx:550px;--dy:0px;--rot:-37deg;--d:0ms\"/><path d=\"M 296 -737 Q 330 -725 395 -737 Q 432 -744 475 -754 Q 500 -760 503 -763 Q 510 -769 506 -775 Q 502 -784 479 -789 Q 457 -793 434 -785 Q 406 -775 375 -767 Q 344 -761 308 -756 C 278 -752 267 -746 296 -737 Z\" style=\"--dx:-319px;--dy:292px;--rot:6deg;--d:11ms\"/><path d=\"M 294 -684 Q 285 -694 272 -702 Q 269 -703 267 -703 C 247 -713 247 -713 254 -691 Q 269 -661 249 -586 L 237 -551 Q 225 -517 189 -483 Q 176 -473 177 -462 Q 180 -450 193 -438 Q 205 -426 221 -439 Q 266 -476 391 -465 L 432 -462 Q 442 -462 454 -459 Q 467 -455 476 -461 Q 485 -464 480 -475 Q 467 -499 446 -504 L 406 -504 Q 373 -504 355 -500 L 343 -499 Q 303 -495 249 -485 Q 242 -484 244 -494 Q 257 -525 270 -558 L 282 -591 Q 292 -621 301 -653 C 307 -672 307 -672 294 -684 Z\" style=\"--dx:43px;--dy:-486px;--rot:-26deg;--d:22ms\"/><path d=\"M 476 -619 Q 488 -665 509 -685 Q 522 -692 513 -701 Q 506 -710 478 -718 Q 463 -722 448 -712 Q 376 -685 294 -684 C 264 -683 271 -651 301 -653 Q 311 -653 320 -655 Q 321 -656 328 -657 L 349 -663 Q 401 -678 429 -680 Q 439 -681 441 -677 Q 451 -673 443 -640 Q 439 -627 436 -614 L 428 -579 Q 416 -533 406 -504 L 391 -465 Q 391 -455 396 -439 Q 403 -418 421 -438 Q 425 -447 432 -462 L 446 -504 Q 455 -537 467 -583 L 476 -619 Z\" style=\"--dx:230px;--dy:299px;--rot:58deg;--d:33ms\"/><path d=\"M 384 -622 Q 381 -637 349 -663 C 326 -682 316 -685 328 -657 Q 338 -633 350 -611 Q 353 -605 357 -601 C 377 -579 381 -576 384 -606 Q 385 -613 384 -622 Z\" style=\"--dx:-431px;--dy:-76px;--rot:-32deg;--d:44ms\"/><path d=\"M 467 -583 Q 483 -584 502 -586 Q 515 -587 516 -592 Q 517 -602 504 -611 Q 489 -618 476 -619 L 436 -614 Q 408 -611 384 -606 L 357 -601 Q 314 -597 282 -591 L 249 -586 Q 87 -573 86 -571 Q 85 -570 84 -568 Q 81 -561 93 -550 Q 120 -526 157 -533 Q 200 -545 237 -551 L 270 -558 Q 292 -564 313 -566 L 331 -568 Q 376 -575 428 -579 L 467 -583 Z\" style=\"--dx:388px;--dy:-247px;--rot:-20deg;--d:55ms\"/><path d=\"M 359 -504 Q 363 -510 363 -524 Q 362 -537 331 -568 C 310 -589 307 -592 313 -566 Q 313 -565 314 -562 Q 330 -507 343 -499 C 349 -494 349 -494 355 -500 Q 356 -501 359 -504 Z\" style=\"--dx:-97px;--dy:361px;--rot:33deg;--d:66ms\"/><path d=\"M 630 -688 Q 646 -713 665 -745 Q 678 -770 689 -782 Q 696 -791 692 -801 Q 688 -811 664 -827 Q 642 -840 627 -839 Q 612 -836 620 -820 Q 635 -792 587 -695 Q 565 -650 531 -601 Q 524 -592 523 -587 Q 520 -578 532 -581 Q 541 -582 559 -602 L 575 -618 Q 590 -636 616 -669 L 630 -688 Z\" style=\"--dx:-193px;--dy:-370px;--rot:-18deg;--d:77ms\"/><path d=\"M 735 -667 Q 861 -695 867 -700 Q 874 -707 871 -714 Q 864 -724 839 -730 Q 823 -733 746 -711 Q 632 -690 630 -688 C 601 -680 595 -678 616 -669 Q 652 -651 698 -659 L 735 -667 Z\" style=\"--dx:336px;--dy:122px;--rot:51deg;--d:88ms\"/><path d=\"M 646 -516 Q 616 -482 543 -448 Q 531 -444 540 -438 Q 607 -432 673 -484 L 700 -515 Q 712 -530 743 -592 Q 749 -608 760 -621 Q 770 -633 760 -643 Q 748 -655 735 -667 C 713 -687 696 -689 698 -659 Q 704 -623 667 -547 Q 666 -546 666 -544 L 646 -516 Z\" style=\"--dx:-363px;--dy:150px;--rot:46deg;--d:99ms\"/><path d=\"M 559 -602 Q 586 -589 646 -516 L 673 -484 Q 712 -442 775 -389 Q 796 -376 846 -384 Q 927 -405 931 -406 Q 937 -412 927 -419 Q 915 -425 817 -453 Q 772 -465 700 -515 L 666 -544 Q 636 -569 605 -601 Q 593 -614 575 -618 C 547 -628 534 -618 559 -602 Z\" style=\"--dx:188px;--dy:-402px;--rot:-32deg;--d:110ms\"/><path d=\"M 510 -291 Q 452 -300 406 -306 Q 391 -309 401 -316 Q 461 -359 513 -389 Q 528 -398 528 -404 Q 529 -414 511 -447 Q 504 -462 489 -464 Q 480 -465 481 -452 Q 481 -419 398 -351 Q 380 -335 351 -325 Q 335 -318 333 -309 Q 332 -294 339 -277 Q 343 -267 355 -269 Q 374 -275 487 -275 C 517 -275 540 -286 510 -291 Z\" style=\"--dx:142px;--dy:451px;--rot:-12deg;--d:121ms\"/><path d=\"M 531 -179 Q 594 -194 657 -203 C 687 -207 676 -221 646 -219 Q 549 -212 431 -190 Q 425 -189 429 -193 Q 583 -304 643 -328 Q 656 -332 655 -344 Q 651 -363 626 -391 Q 614 -404 605 -404 Q 595 -404 593 -389 Q 583 -353 510 -291 L 487 -275 Q 370 -194 355 -188 Q 340 -184 340 -170 Q 339 -158 358 -135 Q 365 -122 380 -130 Q 440 -158 498 -172 L 531 -179 Z\" style=\"--dx:-439px;--dy:-254px;--rot:18deg;--d:132ms\"/><path d=\"M 657 -203 Q 690 -160 696 -158 Q 703 -157 710 -165 Q 716 -175 715 -197 Q 712 -227 643 -266 Q 633 -270 628 -270 Q 624 -269 623 -259 L 646 -219 L 657 -203 Z\" style=\"--dx:361px;--dy:-80px;--rot:-33deg;--d:143ms\"/><path d=\"M 498 -172 Q 504 -154 505 -25 Q 504 -22 503 -20 Q 499 -7 478 -12 Q 451 -19 423 -26 Q 413 -26 411 -21 Q 410 -15 419 -7 Q 479 42 498 71 Q 511 84 522 82 Q 532 79 543 49 Q 559 19 558 -36 Q 557 -88 557 -108 Q 564 -145 549 -163 Q 539 -173 531 -179 C 508 -198 492 -201 498 -172 Z\" style=\"--dx:-252px;--dy:360px;--rot:-49deg;--d:154ms\"/><path d=\"M 324 -116 Q 299 -79 266 -49 Q 242 -22 252 10 Q 256 28 277 20 Q 323 -2 337 -60 Q 347 -88 346 -112 Q 343 -119 338 -122 Q 329 -123 324 -116 Z\" style=\"--dx:-46px;--dy:-347px;--rot:-11deg;--d:165ms\"/><path d=\"M 648 -98 Q 687 -62 732 -10 Q 747 9 761 14 Q 770 15 777 6 Q 789 -7 777 -49 Q 770 -86 708 -109 Q 671 -122 649 -128 Q 642 -132 639 -121 Q 638 -108 648 -98 Z\" style=\"--dx:375px;--dy:315px;--rot:18deg;--d:176ms\"/>"+'</g>'
      + '</svg>';
  }
  const ZK_ICON_CSS = `
    .zk-ic{position:relative;width:28px;height:28px;border-radius:9px;background:linear-gradient(145deg,rgba(56,189,248,.2),rgba(22,119,255,.05));border:1px solid rgba(125,211,252,.22);display:inline-flex;align-items:center;justify-content:center;flex:none;overflow:hidden;font-size:0}
    
    .zk-ic svg{width:17px;height:17px;transform-origin:50% 50%;color:#7dd3fc}
    .zk-ic-ring{position:absolute;inset:2px;border-radius:7px;border:1px dashed rgba(125,211,252,.22);pointer-events:none}
    #zk-set-settings-sidebar .zk-set-cat:hover .zk-ic svg{animation:zk-ic-spin .9s cubic-bezier(.4,0,.2,1) 1;color:#bae6fd}
    #zk-set-settings-sidebar .zk-set-cat:hover .zk-ic-ring{animation:zk-ic-spin 1.6s linear 1 reverse}
    .zk-ic-click svg{animation:zk-ic-spin .6s cubic-bezier(.4,0,.2,1) 1}
    .zk-ic-click .zk-ic-ring{animation:zk-ic-spin 1s linear 1 reverse}
    @keyframes zk-ic-spin{to{transform:rotate(360deg)}}
    @media (prefers-reduced-motion:reduce){.zk-ic svg,.zk-ic-ring{animation:none!important}}
  `;
  const PANEL_GLASS_CSS = `
    
    :host{
      --nc-ink:#0f2740;--nc-ink2:#3b5170;--nc-ink3:#5c7089;--nc-ink4:#8798ab;
      --nc-surface:rgba(255,255,255,.30);
      --nc-side:rgba(255,255,255,.14);
      --nc-side-ink:#2b4a6b;--nc-side-hl:rgba(22,119,255,.10);
      
      --nc-pop:rgba(255,255,255,.66);
      --nc-main:transparent;
      --nc-bar:linear-gradient(180deg,rgba(255,255,255,.66),rgba(255,255,255,.34));
      --nc-card:rgba(255,255,255,.22);
      --nc-card-bd:rgba(255,255,255,.5);
      --nc-line:rgba(255,255,255,.28);
      --nc-row:transparent;--nc-row-hv:rgba(255,255,255,.22);
      --nc-field:rgba(255,255,255,.34);--nc-field-bd:rgba(255,255,255,.62);--nc-field-ink:#14304d;
      --nc-btn:rgba(255,255,255,.34);--nc-btn-bd:rgba(255,255,255,.62);--nc-btn-ink:#14508f;
      --nc-sw-off:rgba(140,160,190,.42);--nc-sw-in:rgba(15,42,74,.10);
      --nc-check-bd:rgba(120,145,175,.55);--nc-check-bg:rgba(255,255,255,.34);
      --nc-track:rgba(24,86,158,.12);--nc-thumb-ink:#1677ff;
      --nc-accent:#1677ff;--nc-accent2:#4aa3ff;
      --nc-glow:rgba(22,119,255,.16);--nc-shadow:rgba(15,42,74,.22);
    --nc-tile:linear-gradient(160deg,rgba(255,255,255,.92),rgba(230,244,255,.72));
    --nc-tile-bd:rgba(24,86,158,.16);
}
    :host(.zk-nc-dark){
      --nc-ink:#eaf2ff;--nc-ink2:#c2d4e8;--nc-ink3:#a2b6cc;--nc-ink4:#8298b0;
      --nc-surface:rgba(22,24,34,.72);
      --nc-side:rgba(255,255,255,.04);
      --nc-side-ink:#c3d5e9;--nc-side-hl:rgba(96,165,250,.14);
      --nc-pop:rgba(22,24,34,.78);
      --nc-main:transparent;
      --nc-bar:linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,.02));
      --nc-card:rgba(255,255,255,.08);
      --nc-card-bd:rgba(255,255,255,.12);
      --nc-row:rgba(255,255,255,.04);--nc-row-hv:rgba(96,165,250,.10);
      --nc-line:rgba(140,175,215,.16);
      --nc-field:rgba(255,255,255,.10);--nc-field-bd:rgba(255,255,255,.18);--nc-field-ink:#e0eaf7;
      --nc-btn:rgba(255,255,255,.07);--nc-btn-bd:rgba(120,170,225,.26);--nc-btn-ink:#8fc2ff;
      --nc-sw-off:#3d4f68;--nc-sw-in:rgba(0,0,0,.40);
      --nc-check-bd:rgba(140,175,215,.50);--nc-check-bg:rgba(9,15,26,.60);
      --nc-track:rgba(255,255,255,.08);--nc-thumb-ink:#9ecbff;
      --nc-accent:#3b82f6;--nc-accent2:#60a5fa;
      --nc-glow:rgba(59,130,246,.28);--nc-shadow:rgba(0,0,0,.55);
  --nc-tile:linear-gradient(160deg,rgba(46,61,87,.60),rgba(22,31,47,.50));
  --nc-tile-bd:rgba(120,170,225,.20);
}

:host{--nc-sun-bg:linear-gradient(135deg,#ffd88a,#ffb443);--nc-sun-ink:#7a4300;--nc-moon-bg:linear-gradient(135deg,#4f7cc4,#2b4a86);--nc-moon-ink:#e8f1ff}
    
    #zk-set-settings-box{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;letter-spacing:.012em;line-height:1.5;text-align:left;direction:ltr;text-indent:0;text-transform:none;font-style:normal;background:var(--nc-surface)!important;color:var(--nc-ink)!important;backdrop-filter:blur(28px) saturate(1.9);-webkit-backdrop-filter:blur(28px) saturate(1.9);border:1px solid var(--nc-card-bd)!important;box-shadow:0 1px 2px rgba(24,28,50,.06),0 24px 64px var(--nc-shadow),inset 0 1px 0 rgba(255,255,255,.7),inset 0 -1px 0 rgba(255,255,255,.12)!important}
    #zk-set-settings-box.zk-nc-switching{animation:zk-nc-pulse .52s cubic-bezier(.4,0,.2,1)}
    @keyframes zk-nc-pulse{0%{filter:brightness(1)}38%{filter:brightness(.86) saturate(1.15)}100%{filter:brightness(1)}}
    #zk-set-settings-sidebar{background:var(--nc-side)!important;color:var(--nc-side-ink)!important;backdrop-filter:blur(26px) saturate(1.4);-webkit-backdrop-filter:blur(26px) saturate(1.4);border-radius:0 22px 22px 0;box-shadow:inset -1px 0 0 rgba(255,255,255,.35)}
    #zk-set-settings-sidebar:before{background:linear-gradient(180deg,transparent,var(--nc-side-hl),transparent)!important}
    #zk-set-settings-sidebar .zk-set-logo{color:var(--nc-ink)!important;border-bottom:1px solid var(--nc-card-bd)!important;white-space:nowrap;gap:8px;padding:22px 14px 16px;font-size:15px}
    #zk-set-settings-sidebar .zk-set-logo .zk-ic{width:24px;height:24px}
    #zk-set-settings-sidebar .zk-set-logo .zk-set-ver{font-size:9px;padding:2px 6px;color:var(--nc-accent)!important;background:rgba(22,119,255,.10)!important;border-color:var(--nc-card-bd)!important}
    #zk-set-settings-sidebar .zk-set-cat{color:var(--nc-side-ink)!important;border-radius:10px}
    #zk-set-settings-sidebar .zk-set-cat:hover{background:var(--nc-side-hl)!important;color:var(--nc-accent)!important}
    #zk-set-settings-sidebar .zk-set-cat.active{background:rgba(58,91,255,.14)!important;color:var(--nc-accent)!important;border-left-color:var(--nc-accent)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.35)!important}
    #zk-set-settings-sidebar .zk-ic{background:linear-gradient(145deg,rgba(22,119,255,.14),rgba(22,119,255,.04));border-color:rgba(22,119,255,.20)}
    #zk-set-settings-sidebar .zk-ic svg{color:var(--nc-accent)}
    #zk-set-settings-sidebar .zk-set-cat:hover .zk-ic svg,#zk-set-settings-sidebar .zk-set-cat.active .zk-ic svg{color:var(--nc-accent)}
    #zk-set-settings-sidebar .zk-ic-ring{border-color:rgba(22,119,255,.20)}
    #zk-set-settings-main{background:var(--nc-main)!important;backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);position:relative}
    
    #zk-set-settings-main .zk-set-to-top{position:absolute;right:18px;bottom:18px;z-index:5;width:40px;height:40px;border-radius:50%;border:1px solid var(--nc-card-bd);background:var(--nc-pop);color:var(--nc-accent);box-shadow:0 8px 24px var(--nc-shadow),inset 0 1px 0 rgba(255,255,255,.35);backdrop-filter:blur(16px) saturate(1.5);-webkit-backdrop-filter:blur(16px) saturate(1.5);display:flex;align-items:center;justify-content:center;cursor:pointer;opacity:0;transform:translateY(10px) scale(.92);pointer-events:none;transition:opacity .22s,transform .22s}
    #zk-set-settings-main .zk-set-to-top.show{opacity:1;transform:none;pointer-events:auto}
    #zk-set-settings-main .zk-set-to-top:hover{background:var(--nc-card);transform:translateY(-2px)}
    #zk-set-settings-main .zk-set-to-top:focus-visible{outline:2px solid var(--nc-accent);outline-offset:2px}
    #zk-set-settings-main .zk-set-to-top svg{width:18px;height:18px;display:block}
    @media (max-width:640px){#zk-set-settings-main .zk-set-to-top{right:12px;bottom:12px;width:44px;height:44px}}
    
    #zk-set-settings-header{background:transparent!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;border-bottom:1px solid rgba(255,255,255,.35)!important;box-shadow:none!important;position:relative;z-index:2}
    #zk-set-settings-header h2{font-size:19px;font-weight:700;letter-spacing:.02em;color:var(--nc-ink)!important}
    #zk-set-settings-body{background:transparent!important}
    #zk-set-settings-footer{background:var(--nc-bar)!important;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border-top:none!important;box-shadow:0 -14px 30px -28px var(--nc-shadow);position:relative;z-index:2}
    #zk-set-settings-footer .zk-set-status,#zk-set-stats{color:var(--nc-ink3)!important}
    
    .zk-set-search{background:var(--nc-field)!important;border:1px solid var(--nc-field-bd)!important;border-radius:999px!important;height:36px!important;padding:0 12px!important;gap:8px!important;backdrop-filter:blur(14px) saturate(1.6);-webkit-backdrop-filter:blur(14px) saturate(1.6);box-shadow:inset 0 1px 0 rgba(255,255,255,.55);transition:border-color .18s,box-shadow .18s}
    .zk-set-search:focus-within{border-color:var(--nc-accent)!important;box-shadow:0 0 0 3px rgba(22,119,255,.18),inset 0 1px 0 rgba(255,255,255,.55)}
    .zk-set-search input:focus-visible{outline:none!important}
    .zk-set-search-ico{width:14px;height:14px;flex:none;color:var(--nc-ink4)}
    .zk-set-search input{color:var(--nc-field-ink)!important;background:transparent!important}
    .zk-set-search input::placeholder{color:var(--nc-ink4)!important}
    #zk-set-search-clear{color:var(--nc-ink3)!important;width:20px;height:20px;border-radius:50%}
    #zk-set-search-clear:hover{background:var(--nc-row-hv)!important}
    #zk-set-settings-close{color:var(--nc-ink2)!important;background:var(--nc-btn)!important;border:1px solid var(--nc-btn-bd)!important}
    #zk-set-settings-close:hover{color:var(--nc-accent)!important;border-color:var(--nc-accent)!important}
    
    .zk-set-group{background:var(--nc-card)!important;border:1px solid var(--nc-card-bd)!important;border-radius:18px!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.75),inset 0 -1px 0 rgba(255,255,255,.10),0 1px 2px rgba(24,28,50,.05),0 12px 32px rgba(24,28,50,.08)!important;margin-bottom:24px}
    
    .zk-set-note{font-size:12px;line-height:1.9;color:var(--nc-ink2);background:var(--nc-card);border:1px solid var(--nc-card-bd);border-radius:12px;padding:10px 14px;margin:2px 0 4px}
    .zk-set-note .zk-set-help{margin-left:6px}
    #zk-set-settings-box.zk-nc-dark .zk-set-group{box-shadow:inset 0 1px 0 rgba(255,255,255,.10),0 14px 36px rgba(0,0,0,.28)!important}
    .zk-set-group-title-text,.zk-set-group-title{color:var(--nc-ink)!important}
    .zk-set-chevron{color:var(--nc-ink3)!important}
    .zk-set-gicon{stroke:var(--nc-ink2)!important;opacity:.9}
    .zk-set-row{background:var(--nc-row)!important;border-color:transparent!important;border-bottom:1px solid var(--nc-line)!important;border-radius:10px;padding-left:10px;padding-right:10px}
    .zk-set-row:hover{background:var(--nc-row-hv)!important}
    .zk-set-row-label{color:var(--nc-ink)!important}
    .zk-set-row-desc{color:var(--nc-ink2)!important;line-height:1.65}
    .zk-set-sub{color:var(--nc-ink2)!important}
    
    .zk-set-select,.zk-set-text,.zk-fb-input,.zk-fb-out,.zk-set-import-ta{background:var(--nc-field)!important;border:1px solid var(--nc-field-bd)!important;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border-radius:10px!important;color:var(--nc-field-ink)!important;box-shadow:inset 0 1px 2px rgba(15,42,74,.04)}
    .zk-set-select:hover,.zk-set-text:hover,.zk-fb-input:hover{border-color:var(--nc-accent)!important}
    .zk-set-select:focus,.zk-set-text:focus,.zk-fb-input:focus,.zk-set-import-ta:focus{border-color:var(--nc-accent)!important;box-shadow:0 0 0 3px var(--nc-glow)!important}
    .zk-set-text::placeholder,.zk-fb-input::placeholder{color:var(--nc-ink4)!important}
    
    .zk-set-select option{background:#fff;color:#14304d}
    #zk-set-settings-box.zk-nc-dark .zk-set-select option{background:#16203a;color:#e0eaf7}
    input[type="checkbox"]{appearance:none;-webkit-appearance:none;width:16px;height:16px;flex:0 0 auto;border:1.5px solid var(--nc-check-bd);border-radius:5px;background:var(--nc-check-bg);cursor:pointer;position:relative;transition:background .16s,border-color .16s,box-shadow .16s;vertical-align:-3px}
    input[type="checkbox"]:hover{border-color:var(--nc-accent)}
    input[type="checkbox"]:checked{background:var(--nc-accent);border-color:var(--nc-accent)}
    input[type="checkbox"]:checked:after{content:'';position:absolute;left:2px;top:-1px;width:9px;height:5px;border:2px solid #fff;border-top:0;border-right:0;transform:rotate(-45deg)}
    input[type="checkbox"]:focus-visible{box-shadow:0 0 0 3px var(--nc-glow)}
    .zk-set-switch .zk-set-slider{background:var(--nc-sw-off);box-shadow:inset 0 1px 3px var(--nc-sw-in),0 0 0 1px rgba(15,42,74,.06)}
    .zk-set-switch input:checked+.zk-set-slider{background:linear-gradient(90deg,var(--nc-accent),var(--nc-accent2));box-shadow:inset 0 1px 3px rgba(0,0,0,.16),0 2px 8px var(--nc-glow)}
    .zk-set-switch .zk-set-slider:before{background:#fff;box-shadow:0 1px 3px rgba(15,42,74,.28)}
    .zk-set-group-toggle{background:rgba(22,119,255,.12)!important;border:1px solid rgba(22,119,255,.28)!important;color:var(--nc-accent)!important;font-weight:600;border-radius:9px}
    .zk-set-site-ov{background:var(--nc-btn)!important;border:1px solid var(--nc-btn-bd)!important;color:var(--nc-btn-ink)!important}
    .zk-set-site-ov:hover{background:rgba(22,119,255,.12)!important;border-color:var(--nc-accent)!important;color:var(--nc-accent)!important}
    .zkss-btn{box-shadow:0 6px 16px var(--nc-glow)!important;font-weight:600;border-radius:10px}
    #zk-fb-gen,#zk-fb-gitee,#zk-fb-form{background:linear-gradient(135deg,var(--nc-accent),var(--nc-accent2))!important;color:#fff!important;border:none!important}
    #zk-fb-copy,#zk-fb-dl,#zk-fb-github{background:var(--nc-btn)!important;border:1px solid var(--nc-btn-bd)!important;color:var(--nc-btn-ink)!important}
    .zk-set-help{background:rgba(22,119,255,.14)!important;color:var(--nc-accent)!important;border-color:rgba(22,119,255,.30)!important}
    
    .zk-set-list{background:var(--nc-field)!important;border:1px solid var(--nc-field-bd)!important}
    .zk-set-list-item{background:var(--nc-btn)!important;border:1px solid var(--nc-card-bd)!important;color:var(--nc-ink)!important}
    .zk-set-list-item span.zk-set-list-val{color:var(--nc-ink2)!important}
    .zk-set-list-btn{background:var(--nc-field)!important;border:1px solid var(--nc-field-bd)!important;color:var(--nc-ink2)!important}
    .zk-set-list-btn:hover{background:var(--nc-accent)!important;color:#fff!important;border-color:var(--nc-accent)!important}
    .zk-set-list-edit{background:var(--nc-field)!important;color:var(--nc-field-ink)!important;border-color:var(--nc-accent)!important}
    .zk-set-add input{background:var(--nc-field)!important;border:1px solid var(--nc-field-bd)!important;color:var(--nc-field-ink)!important}
    .zk-set-add .zk-set-add-batch{background:var(--nc-btn)!important;color:var(--nc-btn-ink)!important;border:1px solid var(--nc-btn-bd)!important}
    .zk-set-import{border:1px solid var(--nc-field-bd)!important;background:var(--nc-field)!important}
    .zk-set-import-mini,.zk-set-import-file{background:var(--nc-btn)!important;color:var(--nc-btn-ink)!important;border:1px solid var(--nc-btn-bd)!important}
    .zk-set-items:empty:after,.zk-set-list-empty{color:var(--nc-ink4)!important}
    
    .zkss-field label,.zkss-title,.zkss-sub,.zkcs-field label{color:var(--nc-ink2)!important}
    .zkss-tip,.zkcs-tip,.zkss-hint{color:var(--nc-ink3)!important}
    .zkss-field input,.zkss-field select,.zkss-field textarea,.zkcs-field input{background:var(--nc-field)!important;border:1px solid var(--nc-field-bd)!important;color:var(--nc-field-ink)!important}
    .zkss-sw{background:var(--nc-sw-off)!important}
    .zkss-sw.on{background:var(--nc-accent)!important}
    .zkss-sw i{background:#fff!important;box-shadow:0 1px 3px rgba(15,42,74,.28)}
    .zkss-card,.zkss-engine,.zkss-item,.zkcs-card{background:var(--nc-btn)!important;border-color:var(--nc-card-bd)!important;color:var(--nc-ink)!important}
    .zkss-val{color:var(--nc-ink3)!important}
    
    .zkss-etable{background:var(--nc-field)!important;border-color:var(--nc-field-bd)!important}
    .zkss-ehead{background:var(--nc-row)!important;color:var(--nc-ink2)!important;border-bottom:1px solid var(--nc-line)!important}
    .zkss-erow{border-bottom:1px solid var(--nc-line)!important;color:var(--nc-ink2)!important}
    .zkss-erow input{background:var(--nc-field)!important;border:1px solid var(--nc-field-bd)!important;color:var(--nc-field-ink)!important}
    .zkss-erow input:focus{border-color:var(--nc-accent)!important}
    .zkss-eops button,.zkss-eorder{background:var(--nc-btn)!important;border:1px solid var(--nc-btn-bd)!important;color:var(--nc-btn-ink)!important}
    .zkss-ebtn,.zkss-eact{background:var(--nc-btn)!important;border:1px solid var(--nc-btn-bd)!important;color:var(--nc-btn-ink)!important}
    .zkss-eenable .zkss-sw{background:var(--nc-sw-off)!important}
    .zkss-eenable .zkss-sw.on{background:var(--nc-accent)!important}
    
    .zk-aw-dhead{background:var(--nc-bar)!important;backdrop-filter:blur(18px) saturate(1.4);-webkit-backdrop-filter:blur(18px) saturate(1.4);border:1px solid var(--nc-card-bd)!important;border-radius:14px!important;padding:9px 12px!important;margin:0 0 14px!important;box-shadow:0 10px 28px var(--nc-shadow),inset 0 1px 0 rgba(255,255,255,.3)!important;position:sticky;top:0;z-index:6}
    .zk-aw-dtitle{color:var(--nc-ink)!important}
    .zk-aw-back{border-color:var(--nc-btn-bd)!important;color:var(--nc-btn-ink)!important;background:var(--nc-btn)!important}
    .zk-aw-back:hover{background:rgba(22,119,255,.12)!important;border-color:var(--nc-accent)!important}
    .zk-aw-pane p,.zk-aw-pane li,.zk-about-desc{color:var(--nc-ink2)!important}
    .zk-aw-pane p b{color:var(--nc-ink)!important}
.zk-fb{background:var(--nc-card)!important;border-color:var(--nc-card-bd)!important}
    .zk-aw-tagline{color:var(--nc-ink3)!important}
    .zk-aw-tip{color:var(--nc-ink4)!important}
    .zk-aw-preview{background:var(--nc-card)!important;border:1px solid var(--nc-card-bd)!important;box-shadow:0 20px 55px var(--nc-shadow),inset 0 1px 0 rgba(255,255,255,.34)!important;backdrop-filter:blur(22px) saturate(1.7);-webkit-backdrop-filter:blur(22px) saturate(1.7)}
    .zk-aw-preview b{color:var(--nc-ink)!important}
    .zk-aw-preview p{color:var(--nc-ink2)!important}
    .zk-aw-core{fill:var(--nc-field)!important;stroke:var(--nc-card-bd)!important}
    .zk-aw-core-name{fill:var(--nc-ink)!important}
    .zk-aw-core-ver{fill:var(--nc-ink3)!important}
    .zk-aw-core-tag{fill:var(--nc-ink4)!important}
    .zk-fb-desc,.zk-fb-tip,.zk-fb-privacy{color:var(--nc-ink2)!important}
    .zk-fb-opts label{color:var(--nc-ink2)!important}
    .zk-fb-shot{border-color:var(--nc-card-bd)!important;background:var(--nc-btn)!important}
    .zk-fb-shot-hint{color:var(--nc-ink2)!important}
    
    .zk-dash-panel,.zk-dash-card,.zk-about-dash{background:var(--nc-card)!important;border-color:var(--nc-card-bd)!important}
    
    .zk-ui-dock{margin:12px 12px 14px;margin-top:auto;display:flex;gap:8px;position:relative;z-index:1}
    
    .zk-ui-dock{display:inline-flex;align-self:flex-start;gap:4px;padding:4px;border-radius:999px;background:rgba(255,255,255,.30);box-shadow:inset 0 1px 0 rgba(255,255,255,.8),0 8px 20px -12px rgba(24,28,50,.4),0 0 0 1px rgba(34,197,94,.10),0 0 14px -4px rgba(34,197,94,.22);transition:box-shadow .45s ease}
    
    .zk-ui-dock.zk-ui-saved{box-shadow:inset 0 1px 0 rgba(255,255,255,.8),0 8px 20px -12px rgba(24,28,50,.4),0 0 0 1px rgba(34,197,94,.34),0 0 20px -2px rgba(34,197,94,.55)}
    .zk-ui-savedot{position:absolute;right:5px;bottom:5px;width:5px;height:5px;border-radius:50%;background:#22c55e;opacity:.55;box-shadow:0 0 5px rgba(34,197,94,.8);pointer-events:none;transition:opacity .45s ease,transform .45s ease}
    .zk-ui-dock.zk-ui-saved .zk-ui-savedot{opacity:1;transform:scale(1.35)}
    #zk-set-settings-box.zk-nc-dark .zk-ui-dock{background:rgba(255,255,255,.07);box-shadow:inset 0 1px 0 rgba(255,255,255,.10)}
    .zk-ui-dock .zk-ui-tile{display:contents}
    .zk-ui-cap{display:none!important}
    .zk-ui-tile{flex:1 1 0;min-width:0;height:66px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;padding:8px 6px;border-radius:13px;border:1px solid var(--nc-tile-bd);background:var(--nc-tile);box-shadow:0 6px 18px var(--nc-glow),inset 0 1px 0 rgba(255,255,255,.4);transition:border-color .22s,box-shadow .22s}
    .zk-ui-tile:hover{border-color:var(--nc-accent);box-shadow:0 8px 22px var(--nc-glow),inset 0 1px 0 rgba(255,255,255,.5)}
    .zk-ui-cap{font-size:9.5px;letter-spacing:.14em;font-weight:700;color:var(--nc-ink3);line-height:1;text-transform:none}
    .zk-ui-pill{position:relative;display:flex;align-items:center;width:62px;height:26px;padding:3px;gap:0;border-radius:999px;background:var(--nc-track);border:1px solid var(--nc-tile-bd);cursor:pointer;transition:background .25s,border-color .25s;flex:none}
    .zk-ui-pill:focus-visible{outline:2px solid var(--nc-accent);outline-offset:2px}
    .zk-ui-thumb{position:absolute;left:3px;top:3px;width:28px;height:18px;border-radius:999px;background:linear-gradient(135deg,var(--nc-accent),var(--nc-accent2));box-shadow:0 2px 8px var(--nc-glow);transition:transform .34s cubic-bezier(.34,1.4,.5,1),background .34s;display:flex;align-items:center;justify-content:center;z-index:0}
    .zk-ui-pill.alt .zk-ui-thumb{transform:translateX(28px)}
    
    .zk-ui-tico{position:absolute;top:0;bottom:0;width:28px;display:flex;align-items:center;justify-content:center;color:var(--nc-ink4);z-index:0;pointer-events:none;opacity:.75}
    .zk-ui-tico.l{left:3px}
    .zk-ui-tico.r{right:3px}
    .zk-ui-tico svg{width:11px;height:11px;display:block}
    .zk-ui-opt{position:relative;z-index:1;flex:1 1 0;min-width:0;height:18px;border:0;background:none;padding:0;font:inherit;font-size:12px;font-weight:700;line-height:18px;text-align:center;color:var(--nc-ink3);cursor:pointer;transition:color .22s;font-family:inherit}
    .zk-ui-opt.on{color:#fff}
    .zk-ui-opt:hover{color:var(--nc-accent)}
    .zk-ui-opt.on:hover{color:#fff}
    .zk-thm-svg{width:13px;height:13px;display:block;color:#fff;overflow:visible}
    .zk-thm-cut{transition:transform .44s cubic-bezier(.4,0,.2,1)}
    .zk-thm-rays{transition:opacity .3s,transform .44s cubic-bezier(.4,0,.2,1);transform-origin:12px 12px}
    #zk-set-settings-box:not(.zk-nc-dark) .zk-ui-theme .zk-ui-thumb{background:var(--nc-sun-bg);box-shadow:0 2px 8px rgba(255,168,56,.45)}
    #zk-set-settings-box:not(.zk-nc-dark) .zk-ui-theme .zk-thm-svg{color:var(--nc-sun-ink)}
    #zk-set-settings-box.zk-nc-dark .zk-ui-theme .zk-ui-thumb{background:var(--nc-moon-bg);box-shadow:0 2px 10px rgba(120,170,255,.45)}
    #zk-set-settings-box.zk-nc-dark .zk-ui-theme .zk-thm-svg{color:var(--nc-moon-ink)}
    #zk-set-settings-box.zk-nc-dark .zk-thm-cut{transform:translateX(-9.4px)}
    #zk-set-settings-box.zk-nc-dark .zk-thm-rays{opacity:0;transform:scale(.5) rotate(35deg)}
    
    .zk-ui-lang .zk-ui-opt{color:transparent!important;z-index:3;height:100%;line-height:1}
    .zk-ui-lang .zk-ui-opt.on{color:transparent!important}
    
    .zk-ui-pill.zk-ui-lang .zk-ui-opt{height:40px;min-width:20px}
    .zk-glyph{position:absolute;left:50%;top:50%;width:26px;height:26px;transform:translate(-50%,-50%);overflow:visible;z-index:2;pointer-events:none;color:var(--nc-accent)}
    .zk-ui-pill.zk-ui-lang{width:40px;height:40px;padding:0;border-radius:999px;justify-content:center;background:transparent;border:0}
    .zk-ui-pill.zk-ui-lang:hover{background:rgba(58,91,255,.14)}
    .zk-ui-pill.zk-ui-lang .zk-ui-thumb{display:none}
    .zk-glyph path{fill:currentColor;transform-box:fill-box;transform-origin:center;transition:transform .5s cubic-bezier(.22,1,.36,1) var(--d,0ms),opacity .32s ease var(--d,0ms)}
    .zk-glyph-fan path{transform:translate(var(--dx),var(--dy)) rotate(var(--rot));opacity:0}
    .zk-ui-lang.alt .zk-glyph-jian path{transform:translate(var(--dx),var(--dy)) rotate(var(--rot));opacity:0}
    .zk-ui-lang.alt .zk-glyph-fan path{transform:translate(0,0) rotate(0);opacity:1}
    .zk-ui-tile-lang .zk-ui-cap{letter-spacing:.06em}
    
    .zk-ui-pill.zk-ui-theme{width:40px;height:40px;padding:0;border-radius:999px;justify-content:center;background:transparent;border:0}
    .zk-ui-pill.zk-ui-theme:hover{background:rgba(58,91,255,.14)}
    .zk-ui-pill.zk-ui-theme .zk-ui-thumb{position:relative;left:auto;top:auto;width:30px;height:30px;transform:none!important;background:transparent!important;box-shadow:none!important}
    .zk-ui-pill.zk-ui-theme.alt .zk-ui-thumb{transform:none!important}
    .zk-ui-pill.zk-ui-theme .zk-ui-tico{display:none}
    .zk-ui-pill.zk-ui-theme .zk-thm-svg{width:26px;height:26px;color:var(--nc-accent)!important}
    #zk-set-settings-box.zk-nc-dark .zk-ui-pill.zk-ui-theme .zk-thm-svg{color:#cfe1ff!important}
    
    #zk-set-settings-box{overflow:hidden}
    #zk-set-settings-box .zk-glass-blobs{position:absolute;inset:0;overflow:hidden;border-radius:inherit;pointer-events:none;z-index:0}
    .zk-glass-blobs i{position:absolute;border-radius:50%;filter:blur(24px);opacity:1;will-change:transform}
    .zk-glass-blobs .g1{width:150px;height:150px;top:60px;left:20px;background:radial-gradient(circle at center,rgba(58,91,255,.30),transparent 60%);animation:zk-drift1 9s ease-in-out infinite}
    .zk-glass-blobs .g2{width:180px;height:180px;top:120px;right:-20px;background:radial-gradient(circle at center,rgba(90,120,255,.28),transparent 60%);animation:zk-drift2 11s ease-in-out infinite}
    .zk-glass-blobs .g3{width:120px;height:120px;bottom:30px;left:46%;background:radial-gradient(circle at center,rgba(56,189,248,.28),transparent 60%);animation:zk-drift1 13s ease-in-out infinite}
    .zk-glass-blobs .g4{width:90px;height:90px;bottom:80px;left:4%;background:radial-gradient(circle at center,rgba(140,90,255,.22),transparent 60%);animation:zk-drift2 8s ease-in-out infinite}
    .zk-glass-blobs .g5{width:130px;height:130px;top:40px;left:30%;background:radial-gradient(circle at center,rgba(140,90,255,.22),transparent 60%);animation:zk-drift2 10s ease-in-out infinite}
    @keyframes zk-drift1{0%,100%{transform:translate(0,0)}50%{transform:translate(36px,-28px)}}
    @keyframes zk-drift2{0%,100%{transform:translate(0,0)}50%{transform:translate(-30px,26px)}}
    #zk-set-settings-box.zk-nc-dark .zk-glass-blobs .g1{background:radial-gradient(circle at center,rgba(90,120,255,.30),transparent 60%)}
    #zk-set-settings-box.zk-nc-dark .zk-glass-blobs .g2{background:radial-gradient(circle at center,rgba(142,166,255,.26),transparent 60%)}
    #zk-set-settings-box.zk-nc-dark .zk-glass-blobs .g3{background:radial-gradient(circle at center,rgba(56,189,248,.22),transparent 60%)}
    #zk-set-settings-box.zk-nc-dark .zk-glass-blobs .g4{background:radial-gradient(circle at center,rgba(150,90,255,.22),transparent 60%)}
    #zk-set-settings-box.zk-nc-dark .zk-glass-blobs .g5{background:radial-gradient(circle at center,rgba(150,90,255,.22),transparent 60%)}
    @media (prefers-reduced-motion:reduce){.zk-glass-blobs i{animation:none!important}}
    #zk-set-settings-sidebar,#zk-set-settings-main{position:relative;z-index:1}
    
    .zk-ask{position:fixed;inset:0;z-index:2147483645;background:rgba(9,15,26,.42);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;animation:zk-ask-in .18s ease both;pointer-events:auto}
    .zk-ask[hidden]{display:none!important}
    @keyframes zk-ask-in{from{opacity:0}to{opacity:1}}
    .zk-ask-card{width:392px;max-width:88vw;border-radius:16px;padding:18px 20px 16px;background:var(--nc-pop);backdrop-filter:blur(28px) saturate(1.7);-webkit-backdrop-filter:blur(28px) saturate(1.7);border:1px solid var(--nc-card-bd);box-shadow:0 26px 70px var(--nc-shadow),inset 0 1px 0 rgba(255,255,255,.4);color:var(--nc-ink);animation:zk-ask-rise .22s cubic-bezier(.2,.8,.2,1) both}
    @keyframes zk-ask-rise{from{opacity:0;transform:translateY(10px) scale(.98)}to{opacity:1;transform:none}}
    .zk-ask-h{display:flex;align-items:center;gap:10px;font-size:14.5px;font-weight:700;color:var(--nc-ink);margin-bottom:8px}
    .zk-ask-ico{width:26px;height:26px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;background:rgba(22,119,255,.14);color:var(--nc-accent);flex:none}
    .zk-ask-p{margin:0 0 12px;font-size:12.5px;line-height:1.7;color:var(--nc-ink2)}
    .zk-ask-chk{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--nc-ink2);cursor:pointer;margin-bottom:14px}
    .zk-ask-acts{display:flex;justify-content:flex-end;gap:9px}
    .zk-ask-btn{font-family:inherit;font-size:12.5px;font-weight:600;padding:7px 14px;border-radius:9px;cursor:pointer;border:1px solid var(--nc-btn-bd);background:var(--nc-btn);color:var(--nc-btn-ink);transition:.18s}
    .zk-ask-btn:hover{border-color:var(--nc-accent);color:var(--nc-accent)}
    .zk-ask-btn.pri{background:linear-gradient(135deg,var(--nc-accent),var(--nc-accent2));border-color:transparent;color:#fff;box-shadow:0 6px 16px var(--nc-glow)}
    .zk-ask-btn.pri:hover{filter:brightness(1.06);color:#fff}
    
    .zk-sel{position:relative;display:block;width:100%;min-width:0}
    .zk-set-row > .zk-sel{flex:none;width:260px;max-width:260px}
    .zk-sel > select{padding:0;border:0;background:none}
    .zk-sel > select{position:absolute;inset:0;width:100%;height:100%;opacity:0;pointer-events:none;-webkit-appearance:none;-moz-appearance:none;appearance:none;border:0;background:none}
    .zk-sel-face{display:flex;align-items:center;gap:8px;width:100%;height:34px;padding:0 10px 0 12px;font:inherit;font-size:12.5px;font-weight:600;color:var(--nc-field-ink);background:var(--nc-field);border:1px solid var(--nc-field-bd);border-radius:10px;cursor:pointer;text-align:left;box-shadow:inset 0 1px 2px rgba(15,42,74,.04);transition:border-color .18s,box-shadow .18s,background .18s}
    .zk-sel-face:hover{border-color:var(--nc-accent)}
    .zk-sel-face.open,.zk-sel-face:focus-visible{outline:none;border-color:var(--nc-accent);box-shadow:0 0 0 3px var(--nc-glow)}
    .zk-sel-txt{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .zk-sel-arw{width:13px;height:13px;flex:none;color:var(--nc-ink3);transition:transform .22s,color .22s}
    .zk-sel-face.open .zk-sel-arw{transform:rotate(180deg);color:var(--nc-accent)}
    
    .zk-nc-dark .zk-sel-pop{box-shadow:0 22px 52px rgba(0,0,0,.62),inset 0 1px 0 rgba(255,255,255,.08)!important}
    
    .zk-sel-pop{pointer-events:auto;position:fixed;z-index:60;padding:6px;border-radius:13px;background:var(--nc-surface);border:1px solid var(--nc-card-bd);box-shadow:0 22px 52px var(--nc-shadow),inset 0 1px 0 rgba(255,255,255,.34);backdrop-filter:blur(22px) saturate(1.6);-webkit-backdrop-filter:blur(22px) saturate(1.6);max-height:264px;overflow:auto;animation:zk-sel-in .14s cubic-bezier(.2,.8,.2,1) both}
    @keyframes zk-sel-in{from{opacity:0;transform:translateY(-5px)}to{opacity:1;transform:none}}
    .zk-sel-opt{display:block;width:100%;padding:8px 11px;border:0;border-radius:8px;background:none;font:inherit;font-size:12.5px;text-align:left;color:var(--nc-ink);cursor:pointer;white-space:nowrap;transition:background .14s,color .14s}
    .zk-sel-opt:hover{background:rgba(22,119,255,.12);color:var(--nc-accent)}
    .zk-sel-opt.on{background:linear-gradient(135deg,var(--nc-accent),var(--nc-accent2));color:#fff;font-weight:600}
    .zk-sel-opt.on:hover{filter:brightness(1.06);color:#fff}

    
    .zk-nc-dark .zkss-etable,.zk-nc-dark .zkss-ico-prev,.zk-nc-dark .zkss-note{background:var(--nc-field)!important;border-color:var(--nc-field-bd)!important;color:var(--nc-ink2)!important}
    .zk-nc-dark .zkss-ehead{background:var(--nc-row)!important;color:var(--nc-ink2)!important;border-color:var(--nc-line)!important}
    .zk-nc-dark .zkss-erow{border-color:var(--nc-line)!important}
    .zk-nc-dark .zkss-erow input{background:var(--nc-field)!important;border-color:var(--nc-field-bd)!important;color:var(--nc-field-ink)!important}
    .zk-nc-dark .zkss-fav,.zk-nc-dark .zkss-localize,.zk-nc-dark .zkss-eorder,.zk-nc-dark .zkss-edel{background:var(--nc-btn)!important;border:1px solid var(--nc-btn-bd)!important;color:var(--nc-btn-ink)!important}
    .zk-nc-dark .zkss-fav:hover,.zk-nc-dark .zkss-localize:hover{background:rgba(22,119,255,.16)!important;border-color:var(--nc-accent)!important;color:var(--nc-accent)!important}
    .zk-nc-dark .zkss-note code,.zk-nc-dark .zkss-etable code{background:rgba(255,255,255,.08)!important;color:#a9c9ff!important}
    .zk-nc-dark .zkvd-row{background:var(--nc-row)!important;border-color:var(--nc-line)!important}
    .zk-nc-dark .zkvd-row input{background:var(--nc-field)!important;border-color:var(--nc-field-bd)!important;color:var(--nc-field-ink)!important}
    .zk-nc-dark .zkvd-add input,.zk-nc-dark .zkvd-fields input{background:var(--nc-field)!important;border-color:var(--nc-field-bd)!important;color:var(--nc-field-ink)!important}
    .zk-nc-dark .zkvd-row input::placeholder{color:var(--nc-ink4)!important}
    .zk-nc-dark .zkvd-name{color:var(--nc-ink)!important}
    .zk-nc-dark .zkvd-row.on{background:rgba(22,119,255,.14)!important;border-color:rgba(96,165,250,.5)!important}
    .zk-nc-dark .zkvd-dot{background:var(--nc-field)!important;border-color:#5a6f88}
    .zk-nc-dark .zkvd-del{background:rgba(239,68,68,.14)!important;border-color:rgba(248,113,113,.4)!important;color:#fca5a5!important}
    .zk-nc-dark .zkvd-reset{background:var(--nc-btn)!important;border-color:var(--nc-btn-bd)!important;color:var(--nc-btn-ink)!important}
    .zk-nc-dark .zkss-subline{color:var(--nc-ink2)!important;border-top-color:var(--nc-line)!important}
    .zk-nc-dark .zkss-pv-stage{box-shadow:inset 0 0 0 1px rgba(255,255,255,.05)}
    .zk-nc-dark .zkvd-note,.zk-nc-dark .zkss-hint{color:var(--nc-ink3)!important}
    .zk-nc-dark .zkcs-type{background:var(--nc-field)!important;border-color:var(--nc-field-bd)!important;color:var(--nc-field-ink)!important}
    .zk-nc-dark .zkcs-note{background:var(--nc-field)!important;color:var(--nc-ink2)!important}
    .zk-nc-dark .zkcs-notice{background:rgba(245,158,11,.14)!important;border-color:rgba(245,158,11,.38)!important;color:#f6c177!important}
    .zk-nc-dark .zk-dash{background:var(--nc-card)!important;border-color:var(--nc-card-bd)!important;color:var(--nc-ink)!important}
    .zk-nc-dark .zk-dash-title{color:var(--nc-ink)!important}
    .zk-nc-dark .zk-dash-title span{color:var(--nc-ink3)!important}
    .zk-nc-dark .zk-dash-cards{color:var(--nc-ink)!important}
    .zk-nc-dark .zk-dash-card,.zk-nc-dark .zk-dash-panel{background:var(--nc-card)!important;border-color:var(--nc-card-bd)!important;color:var(--nc-ink)!important}
    .zk-nc-dark .zk-dash-card-k,.zk-nc-dark .zk-dash-panel-t,.zk-nc-dark .zk-dash-axis{color:var(--nc-ink2)!important;fill:var(--nc-ink2)!important}
    .zk-nc-dark .zk-dash-card-v{color:var(--nc-ink)!important}
    .zk-nc-dark .zk-dash-legend-name{color:var(--nc-ink2)!important}
    .zk-nc-dark .zk-dash-legend-val{color:var(--nc-ink)!important}
    .zk-nc-dark .zk-dash-legend-pct{color:var(--nc-ink3)!important}
    .zk-nc-dark .zk-dash-range button{background:var(--nc-btn)!important;border-color:var(--nc-btn-bd)!important;color:var(--nc-ink2)!important}
    .zk-nc-dark .zk-dash-range button.on{background:linear-gradient(135deg,var(--nc-accent),var(--nc-accent2))!important;border-color:transparent!important;color:#fff!important}
    .zk-nc-dark .zk-dash-empty{color:var(--nc-ink3)!important}
    .zk-nc-dark .zk-aw-info{background:var(--nc-card)!important;border-color:var(--nc-card-bd)!important}
    .zk-nc-dark .zk-aw-info-t{color:var(--nc-ink)!important}
    .zk-nc-dark .zk-aw-info li{color:var(--nc-ink2)!important}
    .zk-nc-dark .zk-aw-lead{color:var(--nc-ink2)!important}
    .zk-nc-dark .zk-aw-upd{background:var(--nc-card)!important;border-color:var(--nc-card-bd)!important}
    .zk-nc-dark .zk-aw-more{background:var(--nc-btn)!important;border-color:var(--nc-btn-bd)!important;color:var(--nc-btn-ink)!important}
    .zk-nc-dark .zk-set-list{background:var(--nc-field)!important;border-color:var(--nc-field-bd)!important}
    .zk-nc-dark .zk-set-list-item{background:var(--nc-btn)!important;border-color:var(--nc-card-bd)!important;color:var(--nc-ink)!important}
    .zk-nc-dark .zk-set-list-btn,.zk-nc-dark .zk-set-list-action-btn{background:var(--nc-btn)!important;border-color:var(--nc-btn-bd)!important;color:var(--nc-btn-ink)!important}
    .zk-nc-dark .zk-set-list-btn:hover,.zk-nc-dark .zk-set-list-action-btn:hover{background:rgba(22,119,255,.16)!important;border-color:var(--nc-accent)!important;color:var(--nc-accent)!important}
    .zk-nc-dark .zk-set-add .zk-set-add-batch{background:var(--nc-btn)!important;border-color:var(--nc-btn-bd)!important;color:var(--nc-btn-ink)!important}
    .zk-nc-dark .zk-set-import,.zk-nc-dark .zk-set-import-ta{background:var(--nc-field)!important;border-color:var(--nc-field-bd)!important;color:var(--nc-field-ink)!important}
    .zk-nc-dark .zk-set-import-mini,.zk-nc-dark .zk-set-import-file{background:var(--nc-btn)!important;border-color:var(--nc-btn-bd)!important;color:var(--nc-btn-ink)!important}
    .zk-nc-dark .zk-fb-input,.zk-nc-dark .zk-fb-out,.zk-nc-dark .zk-fb-shot{background:var(--nc-field)!important;border-color:var(--nc-field-bd)!important;color:var(--nc-field-ink)!important}
    .zk-nc-dark .zk-fb-opts label,.zk-nc-dark .zk-fb-tip,.zk-nc-dark .zk-fb-privacy,.zk-nc-dark .zk-fb-desc{color:var(--nc-ink2)!important}
    .zk-nc-dark .zk-about-desc{background:var(--nc-field)!important;border-color:var(--nc-field-bd)!important;color:var(--nc-ink2)!important}

    
    :host(.zk-nc-dark) #zk-set-help-backdrop{background:rgba(4,8,16,.5)!important}
    :host(.zk-nc-dark) #zk-set-help-pop{background:var(--nc-pop)!important;border:1px solid var(--nc-card-bd)!important;box-shadow:0 26px 80px rgba(0,0,0,.6),0 0 0 1px rgba(255,255,255,.05) inset,0 1px 0 rgba(255,255,255,.08) inset!important;color:var(--nc-ink)!important}
    :host(.zk-nc-dark) #zk-set-help-pop .zk-set-help-head{background:linear-gradient(90deg,var(--nc-side-hl),rgba(30,58,99,.16))!important;color:var(--nc-ink)!important;border-bottom:1px solid var(--nc-line)!important;box-shadow:none!important}
    :host(.zk-nc-dark) #zk-set-help-pop .zk-set-help-head button{background:var(--nc-btn)!important;border-color:var(--nc-btn-bd)!important;color:var(--nc-ink2)!important}
    :host(.zk-nc-dark) #zk-set-help-pop .zk-set-help-head button:hover{background:var(--nc-row-hv)!important;color:var(--nc-ink)!important}
    :host(.zk-nc-dark) #zk-set-help-pop .zk-set-help-sec{border-color:var(--nc-line)!important;background:var(--nc-card)!important;box-shadow:none!important}
    :host(.zk-nc-dark) #zk-set-help-pop .zk-set-help-sec b,
    :host(.zk-nc-dark) #zk-set-help-pop .zk-set-help-sec strong,
    :host(.zk-nc-dark) #zk-set-help-pop .zk-set-help-sec h4{color:var(--nc-accent)!important}
    :host(.zk-nc-dark) #zk-set-help-pop p,
    :host(.zk-nc-dark) #zk-set-help-pop div:not(.zk-set-help-head){color:var(--nc-ink2)!important}
    :host(.zk-nc-dark) #zk-set-help-pop code{background:var(--nc-side-hl)!important;border-color:var(--nc-card-bd)!important;color:var(--nc-accent)!important}
    :host(.zk-nc-dark) #zk-set-help-pop .zk-set-help-body{color:var(--nc-ink2)!important}
    
    .zk-doc-btn{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:9px;
      border:1px dashed rgba(22,119,255,.45);background:rgba(22,119,255,.10);color:var(--nc-accent);font:inherit;font-size:12px;
      font-weight:700;cursor:pointer;transition:border-color .18s,color .18s,background .18s,transform .18s}
    .zk-doc-btn:hover{border-color:var(--nc-accent);background:rgba(22,119,255,.18);transform:translateY(-1px)}
    .zk-vd-docrow{margin:12px 0 14px;display:flex;flex-direction:column;align-items:flex-start;gap:8px}
    .zk-vd-docrow .zk-set-row-desc{margin:0}
    
    #zk-set-settings-footer{margin:0 14px 12px!important;padding:9px 14px!important;border-radius:15px!important;background:var(--nc-card)!important;border:1px solid var(--nc-card-bd)!important;box-shadow:0 12px 26px -18px var(--nc-shadow),inset 0 1px 0 rgba(255,255,255,.32)!important;backdrop-filter:blur(18px) saturate(1.5);-webkit-backdrop-filter:blur(18px) saturate(1.5)}
    @media (max-width:720px){.zk-ui-dock{margin:8px 10px 12px}.zk-ui-tile{height:60px}#zk-set-settings-footer{margin:0 10px 8px!important;padding:8px 10px!important}}
    
    
    .zk-rec-wrap{display:flex;gap:16px;align-items:flex-start}
    .zk-rec-main{flex:1;min-width:0}
    .zk-rec-rail{flex:0 0 248px;position:sticky;top:0;background:var(--nc-card);border:1px solid var(--nc-card-bd);border-radius:14px;padding:12px 12px 8px;box-shadow:0 8px 24px var(--nc-shadow)}
    .zk-rec-head{display:flex;align-items:baseline;gap:8px;margin-bottom:4px}
    .zk-rec-title{font-size:13px;font-weight:700;color:var(--nc-ink)}
    .zk-rec-site{font-size:11px;color:var(--nc-ink3)}
    .zk-rec-note{font-size:11.5px;color:var(--nc-ink2);line-height:1.6;margin-bottom:6px}
    .zk-rec-row{display:flex;align-items:center;gap:10px;padding:9px 8px;border-radius:10px;cursor:pointer}
    .zk-rec-row:hover{background:var(--nc-row-hv)}
    .zk-rec-row:focus-visible{outline:2px solid var(--nc-accent);outline-offset:1px}
    .zk-rec-info{flex:1;min-width:0}
    .zk-rec-name{font-size:13px;font-weight:600;color:var(--nc-ink)}
    .zk-rec-desc{font-size:11.5px;color:var(--nc-ink2);line-height:1.55;margin-top:1px}
    .zk-rec-switch{flex:none}
    .zk-rec-foot{font-size:11px;color:var(--nc-ink4);line-height:1.6;padding:8px 4px 4px}
    .zk-set-alias{display:none!important}
    .zk-rec-flash{animation:zkRecFlash 3s ease both}
    
    .zk-set-row.zk-rec-flash{box-shadow:0 0 0 2px var(--nc-accent)}
    @keyframes zkRecFlash{0%{background:var(--nc-glow);box-shadow:0 0 0 2px var(--nc-accent)}100%{background:transparent;box-shadow:0 0 0 0 transparent}}
    
    #zk-set-settings-box .zk-rec-main .zk-set-row > .zk-sel,
    #zk-set-settings-box .zk-rec-main .zk-set-row > .zk-set-select,
    #zk-set-settings-box .zk-rec-main .zk-set-row > .zk-set-text,
    #zk-set-settings-box .zk-rec-main .zk-set-row > .zk-set-range,
    #zk-set-settings-box .zk-rec-main .zk-set-row > .zk-set-color-wrap{width:auto;max-width:none;flex:1;min-width:0}
    #zk-set-settings-box .zk-rec-main .zk-set-site-ov-empty{display:none}
    @media (max-width:900px){.zk-rec-wrap{flex-direction:column}.zk-rec-rail{flex:none;width:100%;position:static;order:-1}}
    @supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))){
      #zk-set-settings-box{background:#f7fbff!important}
      #zk-set-settings-sidebar{background:#eef7ff!important}
      #zk-set-settings-main{background:#f4f9ff!important}
      .zk-set-group,.zk-fb,.zk-dash-panel{background:#fff!important}
      #zk-set-settings-box.zk-nc-dark{background:#101827!important}
      #zk-set-settings-box.zk-nc-dark #zk-set-settings-sidebar{background:#151f31!important}
      #zk-set-settings-box.zk-nc-dark #zk-set-settings-main{background:#121a29!important}
      #zk-set-settings-box.zk-nc-dark .zk-set-group,#zk-set-settings-box.zk-nc-dark .zk-fb,#zk-set-settings-box.zk-nc-dark .zk-aw-upd{background:#1a2436!important}
    }
  `;

  function ncEnhanceSelects(sr, box) {
    if (!sr || !box) return;
    const sels = sr.querySelectorAll('select:not([data-nc-sel]):not([data-nc-native])');
    if (!sels.length) return;
    let activeClose = null;
    const closeActive = function () { if (activeClose) { try { activeClose(); } catch (e) {} activeClose = null; } };

    try {
      sr.addEventListener('pointerdown', function (e) {
        if (!activeClose) return;
        const path = e.composedPath ? e.composedPath() : [];
        if (activeClose.keep && activeClose.keep(path)) return;

        const t = e.target;
        if (t && t.closest && t.closest('.zk-sel-pop, .zk-sel-face')) return;
        closeActive();
      }, true);
    } catch (e) {}
    Array.prototype.forEach.call(sels, function (sel) {

      const wrap = document.createElement('span');
      wrap.className = 'zk-sel';
      const face = document.createElement('button');
      face.type = 'button';
      face.className = 'zk-sel-face';
      face.setAttribute('aria-haspopup', 'listbox');
      face.innerHTML = '<span class="zk-sel-txt"></span>'
        + '<svg class="zk-sel-arw" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
      wrap.appendChild(face);
      try {
        sel.setAttribute('data-nc-sel', '1');
        sel.parentNode.insertBefore(wrap, sel);
        wrap.appendChild(sel);
      } catch (e) {

        try { sel.removeAttribute('data-nc-sel'); if (wrap.parentNode) { wrap.parentNode.insertBefore(sel, wrap); wrap.remove(); } } catch (e2) {}
        return;
      }
      const txt = face.querySelector('.zk-sel-txt');
      let pop = null;
      function sync() {
        const o = sel.options[sel.selectedIndex];
        txt.textContent = o ? o.textContent : '';
        face.title = o ? o.textContent : '';
        face.setAttribute('aria-label', o ? o.textContent : '');
      }
      function close() {
        if (pop) { try { pop.remove(); } catch (e) {} pop = null; }
        face.classList.remove('open');
        if (activeClose === close) activeClose = null;
        face.keep = null;
      }
      function open() {
        closeActive();
        pop = document.createElement('div');
        pop.className = 'zk-sel-pop';
        pop.setAttribute('role', 'listbox');
        pop.innerHTML = Array.prototype.map.call(sel.options, function (o, i) {
          return '<button type="button" class="zk-sel-opt' + (i === sel.selectedIndex ? ' on' : '') + '" data-i="' + i + '" role="option">' + escHtml(o.textContent) + '</button>';
        }).join('');
        sr.appendChild(pop);
        const r = face.getBoundingClientRect(), hr = box.getBoundingClientRect();
        pop.style.minWidth = Math.max(120, r.width) + 'px';
        const ph = pop.offsetHeight || 0;
        let top = r.bottom - hr.top + 6;

        if (ph && (r.bottom + ph + 14) > hr.bottom) top = Math.max(6, r.top - hr.top - ph - 6);
        pop.style.top = top + 'px';
        pop.style.left = Math.max(6, r.left - hr.left) + 'px';
        face.classList.add('open');
        Array.prototype.forEach.call(pop.querySelectorAll('.zk-sel-opt'), function (b) {

          let done = false;
          function pick(ev) {
            if (ev) { try { ev.preventDefault(); ev.stopPropagation(); } catch (e) {} }
            if (done) return; done = true;
            const i = parseInt(b.getAttribute('data-i'), 10);
            if (i !== sel.selectedIndex) {
              sel.selectedIndex = i;
              try { sel.dispatchEvent(new Event('change', { bubbles: true })); } catch (e) {}
            }
            sync(); close();
          }
          b.addEventListener('pointerdown', pick);
          b.addEventListener('mousedown', pick);
          b.addEventListener('click', pick);
        });
        const cur = pop.querySelector('.zk-sel-opt.on');
        if (cur && typeof cur.scrollIntoView === 'function') { try { cur.scrollIntoView({ block: 'nearest' }); } catch (e) {} }

        activeClose = close;
        close.keep = function (path) { return path.indexOf(pop) >= 0 || path.indexOf(face) >= 0; };
      }
      face.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        if (pop) close(); else open();
      });
      face.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { if (pop) { e.stopPropagation(); close(); } return; }
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          const n = sel.options.length; if (!n) return;
          let i = sel.selectedIndex + (e.key === 'ArrowDown' ? 1 : -1);
          i = Math.max(0, Math.min(n - 1, i));
          if (i !== sel.selectedIndex) { sel.selectedIndex = i; try { sel.dispatchEvent(new Event('change', { bubbles: true })); } catch (err) {} sync(); }
          return;
        }
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (pop) close(); else open(); }
      });
      wrap._ncSync = sync;
      sel.addEventListener('change', sync);
      sync();
    });
  }

  const NC_UI_DARK_CSS = `
  
  html.nc-ui-dark #zk-dlg{background:rgba(4,8,15,.66)!important}
  html.nc-ui-dark #zk-dlg > div{background:rgba(22,24,34,.78)!important;color:#dbe7f5!important;box-shadow:0 24px 70px rgba(0,0,0,.62)!important;border:1px solid rgba(120,170,225,.2)!important}
  html.nc-ui-dark #zk-dlg > div div{color:#dbe7f5!important}
  html.nc-ui-dark #zk-dlg [data-act="cancel"]{background:rgba(255,255,255,.07)!important;border-color:rgba(120,170,225,.28)!important;color:#bcd2ec!important}
  html.nc-ui-dark #zk-cfg-hist{background:rgba(4,8,15,.66)!important}
  html.nc-ui-dark #zk-cfg-hist > div{background:rgba(22,24,34,.78)!important;color:#dbe7f5!important;border:1px solid rgba(120,170,225,.2)!important;box-shadow:0 24px 70px rgba(0,0,0,.62)!important}
  html.nc-ui-dark #zk-cfg-hist .zk-hist-row{background:rgba(255,255,255,.04)!important;border-color:rgba(140,175,215,.18)!important}
  html.nc-ui-dark #zk-cfg-hist .zk-hist-row:hover{background:rgba(96,165,250,.12)!important;border-color:rgba(96,165,250,.45)!important}
  html.nc-ui-dark #zk-cfg-hist .zk-hist-row div[style*="color:#0f172a"]{color:#e7eff9!important}
  html.nc-ui-dark #zk-cfg-hist .zk-hist-row div[style*="color:#94a3b8"]{color:#8fa3b8!important}
  html.nc-ui-dark #zk-cfg-hist .zk-hist-clear{background:rgba(239,68,68,.14)!important;border-color:rgba(248,113,113,.42)!important;color:#fca5a5!important}
  html.nc-ui-dark #zk-cfg-hist .zk-hist-rollback{background:rgba(22,119,255,.18)!important;border-color:rgba(96,165,250,.45)!important;color:#9ecbff!important}
  html.nc-ui-dark #zk-cfg-hist [style*="border-bottom:1px solid #eef2f7"]{border-bottom-color:rgba(140,175,215,.18)!important}
  html.nc-ui-dark #zk-cfg-hist [style*="color:#0f172a"]{color:#e7eff9!important}
  html.nc-ui-dark #zk-bk-mgr{background:rgba(4,8,15,.66)!important}
  html.nc-ui-dark .zk-bk-mgr-box{background:rgba(22,24,34,.78)!important;color:#dbe7f5!important;border:1px solid rgba(120,170,225,.2)!important;box-shadow:0 24px 70px rgba(0,0,0,.62)!important}
  html.nc-ui-dark .zk-bk-mgr-head{border-bottom-color:rgba(140,175,215,.18)!important;color:#e7eff9!important}
  html.nc-ui-dark .zk-bk-mgr-close{background:rgba(255,255,255,.08)!important;color:#bcd2ec!important}
  html.nc-ui-dark .zk-bk-mgr-close:hover{background:rgba(255,255,255,.16)!important}
  html.nc-ui-dark .zk-bk-mgr-item{background:rgba(255,255,255,.04)!important;border-color:rgba(140,175,215,.18)!important;color:#dbe7f5!important}
  html.nc-ui-dark .zk-bk-mgr-item:hover{background:rgba(96,165,250,.12)!important;border-color:rgba(96,165,250,.45)!important}
  html.nc-ui-dark .zk-bk-mgr-name{color:#e7eff9!important}
  html.nc-ui-dark .zk-bk-mgr-meta{color:#8fa3b8!important}
  html.nc-ui-dark .zk-bk-mgr-btn{background:rgba(255,255,255,.07)!important;border:1px solid rgba(120,170,225,.26)!important;color:#bcd2ec!important}
  html.nc-ui-dark .zk-bk-mgr-btn:hover{background:rgba(22,119,255,.18)!important;border-color:#3b82f6!important;color:#9ecbff!important}
  html.nc-ui-dark .zk-bk-mgr-foot{border-top-color:rgba(140,175,215,.18)!important;background:rgba(255,255,255,.04)!important;color:#8fa3b8!important}
`;
  function ncSyncUiDarkClass() {
    try { document.documentElement.classList.toggle('nc-ui-dark', uiTheme() === 'dark'); } catch (e) {}
    try {
      if (!document.getElementById('nc-ui-dark-css')) {
        const st = document.createElement('style');
        st.id = 'nc-ui-dark-css'; st.textContent = NC_UI_DARK_CSS;
        (document.head || document.documentElement).appendChild(st);
      }
    } catch (e) {}
  }
  function openSettings(forceRebuild) {
    const old = document.getElementById('zk-set-cleaner-settings');
    if (old) {

      if (old._close) old._close(); else old.remove();
      if (!forceRebuild) return;
    }

    const cfg = getConfig();
    const baidu = cfg.baidu;
    ncMigrateSiteOverrides(baidu);

    function toast(msg, type) { zkToast(msg, { type: (type === 'err' || type === 'warn') ? type : 'ok', dur: 1800 }); }

    let _savedTimer = 0;
    function pulseSaved() {
      try {
        const dock = sr.querySelector('.zk-ui-dock');
        if (!dock) return;
        dock.classList.add('zk-ui-saved');
        clearTimeout(_savedTimer);
        _savedTimer = setTimeout(function () { try { dock.classList.remove('zk-ui-saved'); } catch (e) {} }, 900);
      } catch (e) {}
    }
    function autoSave(key, val, immediate) {
      baidu[key] = val;
      setConfig(cfg);
      if (immediate) { try { flushConfig(); } catch (e) {} }
      pulseSaved();
    }

    const PROXY_SWITCH = { selSearchTransAuto: ['selSearchTrans', 'auto'] };
    function readProxy(p) { const o = cfg[p[0]]; return o ? o[p[1]] : undefined; }
    function saveProxy(p, val) { if (!cfg[p[0]]) cfg[p[0]] = {}; cfg[p[0]][p[1]] = val; setConfig(cfg); try { flushConfig(); } catch (e) {} }

    const PRESET_HINTS = {
      captchaApiFast: {
        title: '极速接口：需你自备一个 OCR 服务地址（脚本不内置任何服务商）',
        url: NC_DOC.thirdParty,
        toast: '「极速」引擎识别普通数字 / 字母 / 算术验证码，需要你自备一个可信的 OCR 服务地址（可自建，或用社区 / 商业服务）。将打开 README 的「第三方服务」章节，那里列了常见服务与填写方法；把地址粘到上方即可，留空则极速引擎跳过。',
        disclaimer: '免责声明：接口服务均由第三方提供，与本脚本无隶属或合作关系；请勿上传含敏感信息的图片，账号与资费由你与服务提供方自行约定，本脚本不收取任何费用。'
      },
      captchaApiPrecise: {
        title: '精准接口：需自备支持滑块 / 图形的 OCR 服务（脚本不内置任何服务商）',
        url: NC_DOC.thirdParty,
        toast: '「精准」引擎支持普通验证码与滑块，需要你自备「接口地址」与「识别码」（可自建，或用社区 / 商业服务）。将打开 README 的「第三方服务」章节查看可选服务与填写方法；留空则精准引擎跳过。',
        disclaimer: '免责声明：接口服务均由第三方提供，与本脚本无隶属或合作关系；使用即代表你同意其服务条款，上传的验证码图片、账号与额度由你自行负责。'
      },
      captchaMathApi: {
        title: '算术接口地址：需自备支持算术图的识别服务（脚本不内置任何服务商）',
        url: NC_DOC.thirdParty,
        toast: '「算术验证码」识别需要你自备一个服务地址 + Token（多为按次计费的商业接口）。将打开 README 的「第三方服务」章节，那里列了常见服务、接口协议与填写示例；留空则算术图跳过识别。',
        disclaimer: '免责声明：识别服务由第三方提供，与本脚本无隶属或合作关系；上传的验证码图片、账号与资费均由你与服务提供方自行约定，本脚本不收取任何费用。'
      },
      captchaYunmaToken: {
        title: '算术验证码 Token：需自备支持算术图的 OCR 服务（脚本不内置任何服务商）',
        url: NC_DOC.thirdParty,
        toast: '「算术验证码」识别需要一个支持算术图的 OCR 服务 Token（常见为按次计费的商业服务）。将打开 README 的「第三方服务」章节查看可选服务与获取方式；拿到 Token 后粘到上方，留空则算术图跳过识别。',
        disclaimer: '免责声明：相关服务由第三方提供，与本脚本无隶属或合作关系；资费、账号与上传的验证码图片均由你与服务提供方自行约定，本脚本不收取任何费用。'
      }
    };

    const groups = [
      {
        key: 'adblock', label: '净化增强', icon: '🛡',
        sections: [
                    { title: '① 通用防护与外观（全站生效）', items: [
            { k: 'kgpingbis', al:'ad', t: '被动去广告', d: '通用算法扫描悬浮/弹窗牛皮癣广告。作用范围可选：仅已知站点（默认，轻）/ 全站（更重，慎开）/ 关闭', type: 'select', opts: [['known','仅已知站点（默认）'],['all','全站（更重）'],['off','关闭']] },
            { k: 'kgpingbiiframe', al:'iframe', t: '禁用第三方 iframe', d: '屏蔽来自其他域名的内嵌框架，阻断联盟广告与跟踪' },

            { k: 'baidueye', p:'eyecare', t: '护眼模式', d: '全站护眼蒙版（视觉柔和）+ 20-20-20 休息提醒，覆盖全站、视频不反色' },
            { k: 'baidueyeScheduleEnabled', p:'eyecare', t: '护眼时间表', d: '按起止时间自动开关护眼模式（如 07:00–22:00 日间开、夜间关），开启后时间表接管手动开关' },
            { k: 'baidueyeScheduleOn', p:'eyecare', t: '开始时间', d: '护眼模式自动开启时间（HH:MM，24 小时制）', type: 'text', tip: 'HH:MM' },
            { k: 'baidueyeScheduleOff', p:'eyecare', t: '结束时间', d: '护眼模式自动关闭时间（HH:MM，24 小时制）', type: 'text', tip: 'HH:MM' },
            { k: 'baidueyecolor', p:'eyecare', t: '护眼色', d: '选预设暖色调（Kindle/Night Shift 风格）或用取色器自定义', type: 'color',

              presets: [
                { name: '羊皮纸黄', rgb: '244,236,216' },
                { name: '暖黄',     rgb: '255,236,179' },
                { name: '米黄',     rgb: '250,236,205' },
                { name: '淡橄榄绿', rgb: '204,232,207' },
                { name: '暖橙',     rgb: '255,221,170' },
                { name: '月光蓝',   rgb: '214,228,240' },
                { name: '秋日米棕', rgb: '238,220,190' }
              ] },
            { k: 'baidueyestrength', p:'eyecare', t: '护眼强度', d: '护眼蒙版的深浅：柔和 / 标准 / 增强，档位越高画面越柔和', type: 'select', opts: [['soft','柔和'],['standard','标准'],['strong','增强']] },
            { k: 'baidueyerest', p:'eyecare', t: '护眼休息提醒', d: '开启护眼模式后，每 20 分钟提醒你远眺 20 秒（20-20-20 法则）' },

            { k: 'baidueyeSunAuto', p:'eyecare', t: '日出日落自动开关', d: '按日出日落自动开关护眼模式：日落后自动开、日出后自动关；经纬度留空时按本机时区估算' },
            { k: 'baidueyeLat', p:'eyecare', t: '纬度（日出日落）', d: '纬度（-90 ~ 90，如 31.23）；留空则按本机时区估算', type: 'text', tip: '如 31.23，留空按时区估算' },
            { k: 'baidueyeLon', p:'eyecare', t: '经度（日出日落）', d: '经度（-180 ~ 180，如 121.47）；留空则按本机时区估算', type: 'text', tip: '如 121.47，留空按时区估算' },
            { k: 'baidueyeFade', p:'eyecare', t: '渐变过渡', d: '护眼开关时色温/透明度 0.6 秒平滑过渡，不刺眼' },

            { k: 'darkMode', al:'dark mode', t: '暗黑模式', d: '全站深色主题（与护眼模式二选一即可，可同时开但建议只用一种）' },
            { k: 'cleanCopy', al:'clean copy', t: '干净复制', d: '复制正文时去掉末尾声明与 utm / spm 等追踪参数' },
            { k: 'autoUnfold', al:'auto unfold', t: '通用自动展开', d: '自动展开简书 / 知乎 / B站专栏等站点的折叠内容（CSDN 由上方「CSDN 自动展开」负责）' },
            { k: 'linkBypass', al:'link', t: '外链直达', d: '跳过 link.zhihu.com / link.juejin.cn / link.weibo.com 等中转页，直接打开目标网址' },
            { k: 'customSelectors', al:'selector', t: '自定义选择器规则', d: '补充要隐藏的元素选择器（分号或换行分隔，也可写完整 CSS 规则）；站点改版导致内置规则失效时用它兜底', type: 'text', tip: '.ad-banner; #promo' }
          ]},
          { title: '② 搜索引擎 · 净化与美化', items: [            { k: 'kgbaidued', p:'baidu', t: '百度广告过滤', d: '过滤百度搜索系全站广告（含知道 / 百科 / 文库 / 贴吧）' },
            { k: 'kggoogleed', p:'google', t: 'Google 广告过滤', d: '过滤 Google 搜索广告' },
            { k: 'kg360ed', p:'360', t: '360 广告过滤', d: '过滤 360 搜索及子站广告' },
            { k: 'kgbinged', p:'bing', t: 'Bing 广告过滤', d: '过滤 Bing 搜索广告' },
            { k: 'kgyandexed', p:'yandex', t: 'Yandex 广告过滤', d: '过滤 Yandex 搜索广告' },            { k: 'baiducss', p:'baidu', t: '百度卡片式美化', d: '百度搜索结果现代卡片式布局' },
            { k: 'googlecss', p:'google', t: 'Google 卡片美化', d: 'Google 搜索结果现代卡片式布局' },
            { k: 'bingcss', p:'bing', t: 'Bing 卡片美化', d: 'Bing 搜索结果现代卡片式布局' },
            { k: 'yandexcss', p:'yandex', t: 'Yandex 卡片美化', d: 'Yandex 搜索结果现代卡片式布局' },
            { k: 'so360css', p:'360', t: '360 卡片美化', d: '360 搜索结果现代卡片式布局' },
            { k: 'baidulogo', p:'baidu', t: '搜索结果网站图标', d: '在搜索结果中显示网站 favicon' },
            { k: 'baidulianjie', p:'baidu', t: '链接直达优化', d: '跳过百度跳转链接，直达原始网页' },
            { k: 'baiduhot', p:'baidu', t: '隐藏热搜 / AI 栏', d: '隐藏百度热搜推荐和 AI 辅助侧边栏' },
            { k: 'googleAI', p:'google', t: '隐藏 AI 概述', d: '隐藏 Google AI Overview' },
            { k: 'bingAI', p:'bing', t: '隐藏 Bing Copilot', d: '隐藏 Bing 搜索页的 AI / Copilot 侧边栏与深度搜索区' },
            { k: 'baidumenu', p:'baidu', t: '页面快捷入口', d: '在百度页面显示控制面板入口' }]},
          { title: '③ 视频平台 · 净化与增强', items: [            { k: 'kgyoued', p:'yt', al:'youtube youku tencent 优酷 腾讯视频 油管', t: 'YouTube / 优酷 / 腾讯 广告过滤', d: '自动跳过三家平台的贴片广告（同一开关，同时覆盖三家）' },
            { k: 'kgbilied', p:'bili', t: 'B站广告过滤', d: '过滤 B站推广卡片、直播广告、小火箭广告' },
            { k: 'haokanPauseAd', p:'haokan', t: '好看视频暂停广告', d: '自动关闭好看视频暂停时弹出的联盟暂停广告' },
            { k: 'kgtwied', p:'twitter', t: 'Twitter / X 推广过滤', d: '隐藏推广推文' },            { k: 'ytpRotate', p:'yt', t: 'YouTube 旋转 / 翻转', d: '嵌入旋转 / 翻转 / 填充工具栏（普通视频 + Shorts）' },
            { k: 'kgbiliQuality', p:'bili', t: 'B站画质解锁', d: '未登录状态解锁 1080P 画质选项' },
            { k: 'kgbiliLogin', p:'bili', t: 'B站绕过登录', d: '关闭登录弹窗和"请登录后观看"提示' },

            { k: 'biliDanmaku', p:'bili', t: 'B站弹幕过滤', d: '按关键词/正则过滤 B站弹幕（仅 DOM 渲染的弹幕行；Canvas 弹幕请配合 B站自带屏蔽词）' },
            { k: 'biliDanmakuKeywords', p:'bili', t: '弹幕过滤词', d: '弹幕过滤词：换行/分号/逗号分隔；/正则/ 或 /正则/i 为正则匹配', type: 'text', tip: '关键词或 /正则/，换行或分号分隔' },

            { k: 'biliComments', p:'bili', t: 'B站未登录评论', d: '没登录也能看视频评论：最热/最新、无限加载，只读不发言' },
            { k: 'biliNoPause', p:'bili', t: 'B站防自动暂停', d: '拦住未登录自动暂停和登录弹窗；自己点的暂停照常生效' },
            { k: 'biliHomeRefresh', p:'bili', t: 'B站首页刷新免登录', d: '未登录时首页下拉刷新不再要求登录' },
            { k: 'biliLiveQuality', p:'bili', t: 'B站直播最高画质', d: '进直播间自动切最高画质；手动换后 5 分钟内不干预' },
            { k: 'biliMobile', p:'bili', t: 'B站移动端优化', d: '手机网页端：去掉登录催促和下载横幅，恢复倍速按钮' },
            { k: 'kgyoumv', p:'yt', t: 'YouTube 视频下载按钮', d: '在播放器工具栏加下载按钮，跳转到「视频下载」页里选中的解析站并预填链接' },
            { k: 'kgtwimv', p:'twitter', t: 'Twitter / X 视频下载按钮', d: '在推文视频旁添加下载按钮' },
            { k: 'videoSpeed', al:'video speed', t: '视频倍速', d: '全站视频统一播放倍速，1x 位于滑块正中；右侧「1x」一键复位', type: 'range' },
            { k: 'videoSpeedFloat', al:'speed', t: '倍速悬浮球', d: '页面有视频时在角落显示可拖动小球，点开即可切倍速 / 静默播放 / 恢复 1x；无视频页面自动隐藏' },

            { k: 'videoPip', al:'pip', t: '视频画中画', d: '页面有视频时在角落显示「画中画」按钮，点按切入/退出画中画' },
            { k: 'videoLoop', al:'loop', t: '视频循环播放', d: '全站视频循环播放（新加载的视频也自动循环）' },
            { k: 'videoShot', al:'screenshot', t: '视频截图', d: '页面有视频时在角落显示「截图」按钮，点按把当前帧存为 PNG' },
            { k: 'videoVolMemory', al:'volume', t: '音量记忆', d: '跨页记住上次音量：打开新页面视频时自动恢复上次音量' }]},
          { title: '④ 社区内容 · 广告与登录墙', items: [            { k: 'kgzhihued', p:'zhihu', t: '知乎广告 + 登录弹窗', d: '过滤知乎广告、关闭登录弹窗并重定向登录页' },

            { k: 'zhihuLowQuality', p:'zhihu', t: '知乎低质量回答过滤', d: '隐藏低质量回答：短回答且低赞，或已折叠且低赞；顶部有恢复条，可一键恢复' },
            { k: 'zhihuLQMinLen', p:'zhihu', t: '最短字数', d: '正文少于该字数才算短回答（默认 30 字）', type: 'text', tip: '如 30' },
            { k: 'zhihuLQMinUpvotes', p:'zhihu', t: '最少赞同', d: '赞同少于该数才算低赞（默认 5）', type: 'text', tip: '如 5' },
            { k: 'zhihuLQHideFolded', p:'zhihu', t: '隐藏已折叠回答', d: '已被知乎折叠且低赞的回答也隐藏（默认关）' },
            { k: 'zhihuLQWhitelist', p:'zhihu', t: '保留名单（作者/关键词）', d: '保留名单：作者名或正文命中即永不隐藏；换行/分号/逗号分隔，支持 /正则/', type: 'text', tip: '作者名或关键词，换行或分号分隔' },
            { k: 'kgdoubaned', p:'douban', t: '豆瓣广告 + 登录墙', d: '过滤广告并关闭登录弹窗' },
            { k: 'kgweiboed', p:'weibo', t: '微博广告过滤', d: '过滤微博信息流广告' },

            { k: 'weiboTimeline', p:'weibo', t: '微博时间线清理', d: '清理微博时间线：过滤推广/广告与重复推荐内容' },
            { k: 'weiboTimelineHidePromo', p:'weibo', t: '过滤推广/广告', d: '隐藏带「推广 / 广告 / 热推」徽章或广告容器的微博' },
            { k: 'weiboTimelineHideDup', p:'weibo', t: '过滤重复推荐', d: '隐藏与前面已出现微博正文相同的重复推荐（首条保留）' },
            { k: 'kgweixined', p:'weixin', t: '微信公号广告过滤', d: '过滤微信公众文章里插入的广告和推广' },
            { k: 'csdnAd', p:'csdn', t: 'CSDN 广告过滤', d: '去除 CSDN 广告和登录弹窗' },
            { k: 'xhsclean', p:'xiaohongshu', t: '小红书广告清理', d: '清理信息流推广、侧栏广告与登录墙' },
            { k: 'juejinclean', p:'juejin', t: '掘金广告清理', d: '清理掘金信息流与侧栏广告' },
            { k: 'sfclean', p:'segmentfault', t: '思否广告清理', d: '清理思否广告位与登录墙' }]},
          { title: '⑤ 社区内容 · 增强', items: [            { k: 'csdnLink', p:'csdn', t: 'CSDN 外链直达', d: '跳过 CSDN 外链重定向' },
            { k: 'csdnExpand', p:'csdn', t: 'CSDN 自动展开', d: '自动展开全文和代码块' },
            { k: 'csdnClean', p:'csdn', t: 'CSDN 纯净阅读', d: '隐藏侧边栏，文章居中显示' },
            { k: 'kgweibomv', p:'weibo', t: '微博视频下载', d: '在微博视频旁添加下载按钮' },
            { k: 'pojieSignIn', p:'pojie', t: '吾爱破解自动签到', d: '进入吾爱破解论坛后自动完成每日签到' },            { k: 'ldNewTab', p:'linuxdo', t: 'linux.do 标题新标签', d: '点击话题标题时在新标签页打开' },
            { k: 'ldFloor', p:'linuxdo', t: 'linux.do 帖子内楼层号', d: '在帖子页每个回复头部显示「N 楼」（楼主显示「楼主」）' },
            { k: 'ldQuickShare', p:'linuxdo', t: 'linux.do 快捷分享', d: '帖子页右下角显示「分享」按钮，一键复制标题 / 分类 / 标签 / 链接' }]},

        ]
      },
      {
        key: 'captcha', label: '验证码识别', icon: '🔑',
        sections: [
          { title: '① 基础开关', items: [
            { k: 'captchaEnabled', p:'captcha', t: '启用验证码识别', d: '总开关。默认关闭，按需开启；关闭后本页所有设置均不生效。⚠ 免责声明：本分组所接 OCR / 验证码识别服务（含极速 / 精准 / 云码）均为第三方提供，与本脚本无隶属或合作关系；填写接口后，验证码图片与识别码会发送至你所填写的服务器，请仅使用你信任的服务并自行保管账号凭证；脚本不内置任何接口、不收取任何费用，亦不对第三方服务做任何担保。' },
            { k: 'captchaTrigger', p:'captcha', t: '触发方式', d: '手动：点悬浮「识」按钮才扫描（零常驻开销，推荐）；白名单：仅下方名单站点自动扫描；全局：全站常驻扫描（最耗性能，不推荐）。', type: 'select', opts: [['manual','手动（推荐·最省）'],['whitelist','白名单站点'],['global','全局常驻（最耗）']] }
          ]},
          { title: '② 识别引擎与凭证', items: [
            { k: 'captchaEngine', p:'captcha', t: '识别引擎', d: '自动：极速接口优先，失败后回退精准；极速：免识别码，但需填写下方接口地址（数英/算术）；精准：需下方识别码（支持滑块）。', type: 'select', opts: [['auto','自动（极速优先）'],['fast','极速（免识别码·需接口地址）'],['precise','精准（需识别码·含滑块）']] },
            { k: 'captchaApiFast', p:'captcha', t: '极速接口地址', d: '「极速」引擎调用的服务地址。留空 = 极速引擎直接跳过，不向任何外部服务器发送数据。请自行搭建或选用可信 OCR 服务后填写；验证码图片将上传至该地址。脚本不内置任何服务商，点右侧「如何获取」查看可选服务与填写方式。', type: 'text', tip: '粘贴你信任的 OCR 服务地址（可自建/社区/商业接口）', preset: 'captchaApiFast' },
            { k: 'captchaApiPrecise', p:'captcha', t: '精准接口地址', d: '「精准」引擎（含滑块）调用的服务地址。留空 = 精准引擎直接跳过。填写后验证码图片、识别码与当前网页网址会发送给该服务器；脚本不内置任何服务商，点右侧「如何获取」在文档里挑一个可用接口。', type: 'text', tip: '粘贴你选定的接口地址', preset: 'captchaApiPrecise' },
            { k: 'captchaPreciseId', p:'captcha', t: '精准引擎识别码', d: '仅「精准 / 自动」模式需要，由你所填写的接口服务方提供（位数见该服务说明）。留空则精准模式跳过识别。', type: 'text', tip: '服务方给你的识别码' },
            { k: 'captchaMathApi', p:'captcha', t: '算术接口地址', d: '仅「算术验证码」（如「3+5=?」图片）需要。脚本不内置任何服务商，请填入一个支持 {image, type, token} JSON 协议的识别接口地址；留空则算术图跳过识别，不会上传任何内容。', type: 'text', tip: '如 https://你的服务/api/ocr', preset: 'captchaMathApi' },
            { k: 'captchaYunmaToken', p:'captcha', t: '算术验证码 Token', d: '仅「算术验证码」需要（如「3+5=?」图片）。需你自备支持算术图的 OCR 服务 Token（多为按次计费），脚本不内置任何服务商；点右侧「如何获取」查看可选服务。留空则算术图跳过识别。', type: 'text', tip: '服务方给你的 Token', preset: 'captchaYunmaToken' },
            { k: 'captchaYunmaDev', p:'captcha', t: '开发者标识（可选）', d: '你所选识别服务后台的「开发者标识」，用于把调用归属到你的账号。可选，留空则请求不带该标识（由服务方自行归属），不影响识别功能。', type: 'text', tip: '服务方的开发者标识（可留空）' }
          ]},
          { title: '③ 智能与防护', items: [
            { k: 'captchaAutoFind', p:'captcha', t: '自动查找验证码', d: '无手动规则时，按属性关键词（code/captcha/yzm…）自动定位验证码与输入框并填充。' },
            { k: 'captchaShowHint', p:'captcha', t: '显示提示条', d: '顶部灰条显示识别状态（识别中 / 完成 / 错误）。' },
            { k: 'captchaSlide', p:'captcha', t: '滑动验证码', d: '启用滑动拼图 / 滑块行为验证码的自动识别与拖拽。需「精准引擎 + 识别码」。' }
          ]}
        ]
      },
      {
        key: 'selsearch', label: '划词搜索', icon: '✏️',
        sections: [
          { title: '总开关', items: [
            { k: 'selectionSearch', p:'selsearch', t: '启用划词搜索', d: '选中网页文字弹出搜索工具条（默认开启，修改后刷新页面生效）' },
            { k: 'selSearchShowTranslate', p:'selsearch', t: '显示翻译按钮', d: '工具条末尾显示「译」按钮，点按划词翻译' },
            { k: 'selSearchTransAuto', p:'selsearch', t: '自动翻译', d: '划词后立即自动翻译（默认关闭，避免打扰）' },
            { k: 'selSearchAlwaysShowOpenLink', p:'selsearch', t: '打开链接按钮常驻', d: '无论选中内容是否像地址，都显示「打开网站」按钮（默认关闭）' }
          ]}
        ],
        custom: 'selsearch'
      },
      {
        key: 'videodl', label: '视频下载', icon: '📥',
        custom: 'videodl'
      },
      {
        key: 'perf', label: '性能与高级', icon: '⚡',
        sections: [

          { title: '统计与显示', items: [
            { k: 'adStats', al:'stats', t: '广告拦截统计', d: '统计并显示本次/累计/当前站点拦截数量。关闭后不再扫描 DOM，可略微降低开销，设置面板仍显示「统计已关闭」' },
            { k: 'adBadge', al:'badge', t: '右下角拦截计数角标', d: '在页面右下角常驻一个小盾牌，显示本次已拦截的广告数量，点击可查看明细（本次/累计/当前站点）。默认关闭，避免遮挡页面内容。' }
          ]}
        ]
      },
      {

        key: 'lists', label: '名单管理', icon: '📋',

        listSections: [

          { key: 'siteScopeList', title: '① 站点级 · 生效范围',
            desc: '决定脚本在哪些站点运行：上方选模式，下方填名单。名单匹配规则为「当前域名包含该条目」（填 baidu.com 即覆盖其全部子域），填主域名即可。想只停当前站：上方模式切为「名单内不生效」，下方填当前域名，刷新后生效。',
            placeholder: '如 icbc.com.cn（填主域名即可）',
            switch: { k: 'siteScopeMode', t: '生效范围', d: '决定脚本在哪些站点运行：全部站点 = 不限；仅名单内生效 = 只在下方名单内的站点运行，其余站点注入后秒退（近零开销）；名单内不生效 = 名单内站点整站暂停（不注入任何净化/美化/划词/验证码）。改动需刷新页面生效。',
              type: 'select', opts: [['all', '全部站点'], ['only', '仅名单内生效'], ['except', '名单内不生效']] },
            actions: [ { id: 'import-preset', label: '导入预设敏感站点' }, { id: 'clear', label: '清空名单' } ] },

          { key: 'captchaWhitelist', title: '② 验证码级 · 自动扫描站点', desc: '只在「验证码识别」模块内生效：触发方式选「白名单站点」时，仅这些站点会自动扫描识别。填完整 URL 或 *.example.com 亦可（脚本会自动提取域名主体）。不影响广告净化等其他功能。', placeholder: '如 example.com' },
          { key: 'captchaBlacklist', title: '② 验证码级 · 跳过识别站点', desc: '只在「验证码识别」模块内生效：URL 含其中字符串的页面会跳过验证码识别，避免在与验证码无关的页面反复出错打扰。不影响广告净化等其他功能。', placeholder: '输入网址片段' },

          { key: 'pingbiurl', title: '③ 内容级 · 内容屏蔽（网址 / 关键词）',
            desc: '只在搜索结果里生效：命中即移除该结果条目（百度 / Google / Bing / 360 / Yandex 等），不影响整站运行。上方开关总控下方两份名单。建议填有区分度的条目；过短的条目（如 com、通用词）会误伤大量结果。',
            placeholder: '输入网址关键词',
            switch: { k: 'contentBlock', t: '关键词/网址内容屏蔽', d: '按关键词 / 网址统一屏蔽搜索与社区内容（覆盖范围随版本补充，清单见更新日志）。关闭后下方两份名单都失效。单站点例外用本行右侧「仅本站」按钮。' },
            more: [ { key: 'pingbikw', placeholder: '输入关键词（至少2个字）' } ] }
        ]
      },
      {
        key: 'shortcuts', label: '快捷键', icon: '⌨️',
        sections: [
          { title: '全局快捷键', items: [
            { k: 'shortcutPanel', al:'panel shortcut', t: '打开控制面板', d: 'Ctrl+Shift+A 一键打开设置面板' },
            { k: 'shortcutPause', al:'pause', t: '暂停/恢复净化', d: 'Ctrl+Shift+P 全局暂停或恢复广告净化' }
          ]},
          { title: 'YouTube 视频旋转', items: [
            { k: 'shortcutYtp', p:'yt', t: '旋转快捷键', d: 'Alt+Shift+R/F/H/V 旋转/填充/翻转视频' }
          ]},

          { title: '面板内键盘操作', note: 'Tab 在面板内移动焦点 · Esc 关闭面板 · Ctrl+Shift+A 打开面板', noteHelp: ['shortcutEsc', 'shortcutTab'], items: [] }
        ]
      },
      {
        key: 'cloud', label: '配置同步', icon: '⚙️',
        custom: 'cloud'
      },
      {
        key: 'about', label: '关于', icon: 'ℹ️',
        custom: 'about'
      }
    ];

    const NC_PINNED_LAST_CAT = 'about';

    (function applyCatOrder() {

      groups.sort((a, b) =>
        (a.key === NC_PINNED_LAST_CAT ? 1 : 0) - (b.key === NC_PINNED_LAST_CAT ? 1 : 0));
      const saved = (getConfig().ui && Array.isArray(getConfig().ui.catOrder) && getConfig().ui.catOrder.length) ? getConfig().ui.catOrder : [];
      if (!saved.length) return;
      const sortable = groups.filter(g => g.key !== NC_PINNED_LAST_CAT);
      const keys = sortable.map(g => g.key);
      const order = saved.filter(k => keys.indexOf(k) >= 0);

      keys.forEach((k, i) => {
        if (order.indexOf(k) >= 0) return;
        let at = 0;
        for (let j = i - 1; j >= 0; j--) {
          const p = order.indexOf(keys[j]);
          if (p >= 0) { at = p + 1; break; }
        }
        order.splice(at, 0, k);
      });
      sortable.sort((a, b) => order.indexOf(a.key) - order.indexOf(b.key));
      const pinned = groups.filter(g => g.key === NC_PINNED_LAST_CAT);
      groups.length = 0;
      sortable.forEach(g => groups.push(g));
      pinned.forEach(g => groups.push(g));
    })();

    const NC_ALIAS = {
      bili: 'bilibili 哔哩哔哩 b站', yt: 'youtube 油管', twitter: 'twitter 推特 x',
      weibo: 'weibo 微博', zhihu: 'zhihu 知乎', baidu: 'baidu 百度',
      google: 'google 谷歌', bing: 'bing 必应', '360': '360 so', yandex: 'yandex',
      haokan: 'haokan 好看视频', douban: 'douban 豆瓣', weixin: 'weixin 微信 公众号',
      csdn: 'csdn', xiaohongshu: 'xiaohongshu 小红书 xhs', juejin: 'juejin 掘金',
      segmentfault: 'segmentfault 思否 sf', pojie: '52pojie 吾爱破解 pojie',
      linuxdo: 'linux.do linuxdo', captcha: 'captcha 验证码',
      selsearch: 'selection search 划词', eyecare: 'eye care 护眼'
    };

    const NC_REC_MAP = [
      ['bili', '哔哩哔哩', 'bilibili.com',
        ['biliHomeRefresh', 'kgbilied', 'kgbiliQuality', 'biliComments', 'biliNoPause', 'biliDanmaku', 'biliMobile'],
        [['/video/', ['biliComments', 'kgbiliQuality', 'biliNoPause', 'kgbiliLogin', 'biliDanmaku']],
         ['live', ['biliLiveQuality', 'kgbilied', 'kgbiliQuality']]]],
      ['haokan', '好看视频', 'haokan.baidu.com', ['haokanPauseAd']],
      ['baidu', '百度', 'baidu.com', ['kgbaidued', 'baiducss', 'baidulianjie', 'baiduhot', 'baidumenu', 'baidulogo']],
      ['zhihu', '知乎', 'zhihu.com', ['kgzhihued', 'zhihuLowQuality', 'autoUnfold', 'linkBypass']],
      ['weibo', '微博', 'weibo.com', ['kgweiboed', 'weiboTimeline', 'kgweibomv']],
      ['google', '谷歌', 'google.com', ['kggoogleed', 'googlecss', 'googleAI']],
      ['bing', '必应', 'bing.com', ['kgbinged', 'bingcss', 'bingAI']],
      ['360', '360 搜索', 'so.com', ['kg360ed', 'so360css']],
      ['yandex', 'Yandex', 'yandex', ['kgyandexed', 'yandexcss']],
      ['yt', 'YouTube', 'youtube.com', ['kgyoued', 'ytpRotate', 'kgyoumv']],
      ['yt', 'YouTube', 'youtu.be', ['kgyoued', 'ytpRotate', 'kgyoumv']],
      ['youku', '优酷', 'youku.com', ['kgyoued']],
      ['tencent', '腾讯视频', 'v.qq.com', ['kgyoued']],
      ['twitter', 'Twitter / X', 'twitter.com', ['kgtwied', 'kgtwimv']],
      ['twitter', 'Twitter / X', 'x.com', ['kgtwied', 'kgtwimv']],
      ['csdn', 'CSDN', 'csdn.net', ['csdnAd', 'csdnExpand', 'csdnClean', 'csdnLink']],
      ['douban', '豆瓣', 'douban.com', ['kgdoubaned']],
      ['xiaohongshu', '小红书', 'xiaohongshu.com', ['xhsclean']],
      ['juejin', '掘金', 'juejin.cn', ['juejinclean']],
      ['segmentfault', '思否', 'segmentfault.com', ['sfclean']],
      ['weixin', '微信公众号', 'mp.weixin.qq.com', ['kgweixined']],
      ['linuxdo', 'linux.do', 'linux.do', ['ldNewTab', 'ldFloor', 'ldQuickShare']],
      ['pojie', '吾爱破解', '52pojie.cn', ['pojieSignIn']]
    ];

    const NC_REC_GENERIC = ['darkMode', 'baidueye', 'cleanCopy', 'autoUnfold'];

    function ncSiteProfile() {
      const h = '.' + String(HOST || '').toLowerCase() + '.';
      const href = String((typeof location !== 'undefined' && location.href) || '');
      for (const e of NC_REC_MAP) {
        if (h.indexOf('.' + e[2] + '.') < 0) continue;
        let keys = e[3];
        const pages = e[4] || [];
        for (const pg of pages) {
          if (pg[0] === '' || href.indexOf(pg[0]) >= 0) { keys = pg[1]; break; }
        }
        return { p: e[0], site: e[1], keys: keys };
      }
      return null;
    }
    const NC_PROFILE = ncSiteProfile();

    const ITEM_BY_KEY = {};
    groups.forEach(g => {
      (g.sections || []).forEach(sec => (sec.items || []).forEach(it => { ITEM_BY_KEY[it.k] = it; }));
      (g.listSections || []).forEach(ls => { if (ls.switch) ITEM_BY_KEY[ls.switch.k] = ls.switch; });
    });

    function ncClusterItems(items, curP) {
      const first = {};
      items.forEach((it, i) => { if (it.p && first[it.p] === undefined) first[it.p] = i; });
      return items.map((it, i) => ({ it: it, k: it.p ? (it.p === curP ? -1 : first[it.p]) : i, i: i }))
        .sort((a, b) => (a.k - b.k) || (a.i - b.i)).map(x => x.it);
    }

    function buildRecRail() {
      const prof = NC_PROFILE;
      const keys = prof ? prof.keys : NC_REC_GENERIC;
      const rows = keys.map(k => {
        const it = ITEM_BY_KEY[k];
        if (!it) return '';
        return '<div class="zk-rec-row" data-key="' + k + '" tabindex="0" role="button">'
          + '<div class="zk-rec-info"><div class="zk-rec-name">' + escHtml(tp('item.t.' + k, it.t)) + '</div>'
          + '<div class="zk-rec-desc">' + escHtml(tp('item.d.' + k, it.d)) + '</div></div>'
          + '<label class="zk-set-switch zk-rec-switch"><input type="checkbox"' + (baidu[k] ? ' checked' : '') + '><span class="zk-set-slider"></span></label></div>';
      }).join('');
      return '<aside class="zk-rec-rail">'
        + '<div class="zk-rec-head"><span class="zk-rec-title">' + escHtml(tp('panel.recommended', '本站推荐')) + '</span>'
        + (prof ? '<span class="zk-rec-site">' + escHtml(prof.site) + '</span>' : '') + '</div>'
        + (prof ? '' : '<div class="zk-rec-note">' + escHtml(tp('panel.recGeneric', '本站暂无专属功能，先看看通用项')) + '</div>')
        + '<div class="zk-rec-list">' + rows + '</div>'
        + '<div class="zk-rec-foot">' + escHtml(tp('panel.recHint', '点一行跳到对应设置，开关可直接切换')) + '</div></aside>';
    }

    function buildSwitch(item, val) {
      const help = getHELP()[item.k] ? `<span class="zk-set-help" data-help="${item.k}" title="${t('panel.helpTip')}">?</span>` : '';
      let ctrl = '';
      if (item.type === 'select') {
        ctrl = `<select class="zk-set-select" data-key="${item.k}">` +
          (item.opts || []).map(o => `<option value="${o[0]}" ${(val === o[0]) ? 'selected' : ''}>${o[1]}</option>`).join('') +
          `</select>`;
      } else if (item.type === 'text') {
        ctrl = `<input type="text" class="zk-set-text" data-key="${item.k}" placeholder="${tp('ph.' + item.k, item.tip || '')}" value="${val || ''}">`;

        if (item.preset) {
          const ph = PRESET_HINTS[item.k];
          const phTitle = ph ? ph.title : tp('panel.apiGuide', '接口填写说明');

          const phLabel = t('panel.apiGuide') || '如何获取';
          if (ph && ph.url) {
            ctrl += `<a class="zk-set-preset-btn" href="${ph.url}" target="_blank" rel="noopener noreferrer" data-preset="${item.k}" title="${phTitle}">${phLabel}</a>`;
          } else {
            ctrl += `<button type="button" class="zk-set-preset-btn" data-preset="${item.k}" title="${phTitle}">${phLabel}</button>`;
          }
        }
      } else if (item.type === 'color') {

        const rgba = val || 'rgba(204,232,207,1)';
        const _m = String(rgba).match(/rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/);
        const _cur = _m ? [+_m[1], +_m[2], +_m[3]] : null;
        let _presets = '';
        if (item.presets && item.presets.length) {
          _presets = '<div class="zk-set-presets">' + item.presets.map(function (p) {
            const pr = String(p.rgb).split(',').map(function (x) { return +x; });
            const hit = _cur && pr[0]===_cur[0] && pr[1]===_cur[1] && pr[2]===_cur[2];
            return '<button type="button" class="zk-set-preset-chip' + (hit ? ' active' : '') +
              '" data-rgb="' + p.rgb + '" title="' + (p.name||'') + '" aria-label="' + (p.name||'') +
              '" style="background:rgb(' + p.rgb + ')"></button>';
          }).join('') + '</div>';
        }
        ctrl = '<div class="zk-set-color-wrap">' + _presets +
          '<div class="zk-set-color"><input type="color" value="' + ncRgbToHex(rgba) + '"><span>' + rgba + '</span></div></div>';
      } else if (item.type === 'range') {

        var _sv = parseFloat(val); if (isNaN(_sv)) _sv = 1;
        var _resetBtn = item.reset === false ? '' : '<button type="button" class="zk-set-range-reset" title="' + t('panel.reset1x') + '">1x</button>';
        ctrl = '<div class="zk-set-range" data-key="' + item.k + '">'
          + '<input type="range" min="0" max="100" step="1" value="' + ncVideoSpeedToSlider(_sv) + '" aria-label="' + (item.t || '') + '">'
          + '<span class="zk-set-range-val">' + ncVideoSpeedLabel(_sv) + '</span>'
          + _resetBtn + '</div>';
      } else {
        ctrl = `<label class="zk-set-switch"><input type="checkbox" ${val ? 'checked' : ''}><span class="zk-set-slider"></span></label>`;
      }

      const tLabel = tp('item.t.' + item.k, item.t);
      let tDesc = tp('item.d.' + item.k, item.d);

      if (item.k === 'darkMode') {
        try {
          if (document.documentElement && document.documentElement.hasAttribute('data-nc-dark-standdown')) {
            tDesc += '（本站自带暗黑模式，脚本已让行；可用油猴菜单强制接管）';
          }
        } catch (e) {}
      }

      let siteOvBtn = '<span class="zk-set-site-ov zk-set-site-ov-empty" aria-hidden="true"></span>';
      if (item.type === undefined) {
        try { const _sh = String(HOST || (location && location.hostname) || '').toLowerCase();
          ncMigrateSiteOverrides(baidu);
          const _o = ncSiteOverride(baidu, item.k, _sh);
          const _cls = _o === 'force' ? ' on-force' : _o === 'skip' ? ' on-skip' : '';
          const _txt = _o === 'force' ? '本站强制' : _o === 'skip' ? '本站跳过' : '仅本站';
          siteOvBtn = '<button type="button" class="zk-set-site-ov' + _cls + '" data-key="' + item.k + '" title="在本站单独开启/关闭此功能">'+ _txt + '</button>';
        } catch (e) {}
      }

      const _al = item.al || (item.p ? (NC_ALIAS[item.p] || '') : '');
      const _aliasHtml = _al ? `<span class="zk-set-alias">${_al}</span>` : '';
      return `<div class="zk-set-row" data-key="${item.k}">
        <div class="zk-set-row-info"><div class="zk-set-row-label">${tLabel}${help}</div><div class="zk-set-row-desc">${tDesc}</div>${_aliasHtml}</div>
        ${ctrl}${siteOvBtn}
      </div>`;
    }

    function buildGroupToggle(sec) {
      const n = (sec.items || []).filter(it => it.type !== 'select' && it.type !== 'text' && it.type !== 'color' && it.type !== 'range').length;
      if (n < 2) return '';
      return `<button class="zk-set-group-toggle" data-group="${sec.title}">${t('panel.allOn')}</button>`;
    }

    function buildSectionsHtml(sections) {
      let h = '';
      for (const sec of sections) {

        const secKey = 'sec.' + sec.title;
        const secTitle = tp(secKey, sec.title);
        h += `<div class="zk-set-group" data-group="${sec.title}"><div class="zk-set-group-title"><span class="zk-set-group-title-text">${secTitle}</span>${buildGroupToggle(sec)}</div>`;

        for (const item of ncClusterItems(sec.items, NC_PROFILE ? NC_PROFILE.p : '')) {
          h += buildSwitch(item, PROXY_SWITCH[item.k] ? readProxy(PROXY_SWITCH[item.k]) : baidu[item.k]);
        }

        if (sec.note) {
          const helps = (sec.noteHelp || []).map(k => `<span class="zk-set-help" data-help="${k}" title="${t('panel.helpTip')}">?</span>`).join('');
          h += `<div class="zk-set-note">${tp('panel.kbdHint', sec.note)}${helps}</div>`;
        }
        h += '</div>';
      }
      return h;
    }

    function buildListSectionsHtml(listSections) {

      function listBlockHtml(listKey, ph) {
        return `<div class="zk-set-list" data-list="${listKey}"><div class="zk-set-items"></div>
          <div class="zk-set-add"><input type="text" placeholder="${ph}"><button>${t('panel.add') || '添加'}</button><button type="button" class="zk-set-add-batch" title="批量导入：选择 txt / csv 文件，或直接粘贴多行内容">批量导入</button></div>
          <div class="zk-set-import" hidden><textarea class="zk-set-import-ta" rows="5" placeholder="每行一个；也支持用逗号 / 分号 / Tab 分隔。可直接 Ctrl+V 粘贴多行，或选择 txt / csv 文件；以 # 开头的行会被忽略。"></textarea><div class="zk-set-import-bar"><button type="button" class="zk-set-import-mini" data-imp="clip" title="读取系统剪贴板并填入上方文本框（需要浏览器授权）">从剪贴板粘贴</button><label class="zk-set-import-file" title="选择本地 txt / csv 文件，内容会填入上方文本框供你确认">选择 txt / csv 文件<input type="file" accept=".txt,.csv,.tsv,text/plain,text/csv"></label><span class="zk-set-import-count"></span><span class="zk-set-import-spacer"></span><button type="button" class="zk-set-import-mini zk-set-import-cancel">取消</button><button type="button" class="zk-set-import-go">导入</button></div></div></div>`;
      }

      function subLabelHtml(listKey) {
        const s = tp('ls.sub.' + listKey, '');
        return s ? `<div class="zk-set-sub">${s}</div>` : '';
      }
      let h = '';
      for (const ls of listSections) {
        const help = getHELP()[ls.key] ? `<span class="zk-set-help" data-help="${ls.key}" title="${t('panel.helpTip')}">?</span>` : '';
        const actions = ls.actions ? `<div class="zk-set-list-actions">` + ls.actions.map(a => `<button type="button" class="zk-set-list-action-btn" data-action="${a.id}">${a.label}</button>`).join('') + `</div>` : '';
        const swRow = ls.switch ? buildSwitch(ls.switch, PROXY_SWITCH[ls.switch.k] ? readProxy(PROXY_SWITCH[ls.switch.k]) : baidu[ls.switch.k]) : '';

        const lsTitle = tp('ls.title.' + ls.key, ls.title);
        const lsDesc = tp('ls.desc.' + ls.key, ls.desc);
        const lsPh = tp('ls.ph.' + ls.key, ls.placeholder);
        const moreHtml = (ls.more || []).map(m => subLabelHtml(m.key) + listBlockHtml(m.key, tp('ls.ph.' + m.key, m.placeholder))).join('');
        h += `<div class="zk-set-group"><div class="zk-set-group-title">${lsTitle}${help}</div><div class="zk-set-row-desc" style="margin-bottom:10px">${lsDesc}</div>
          ${swRow}
          ${subLabelHtml(ls.key)}
          ${listBlockHtml(ls.key, lsPh)}
          ${moreHtml}${actions}</div>`;
      }
      return h;
    }

    let sectionsHtml = '';
    for (const g of groups) {
      sectionsHtml += `<div class="zk-set-section" data-section="${g.key}">`;

      if (g.sections) {
        const sHtml = buildSectionsHtml(g.sections);

        sectionsHtml += (g.key === 'adblock')
          ? '<div class="zk-rec-wrap"><div class="zk-rec-main">' + sHtml + '</div>' + buildRecRail() + '</div>'
          : sHtml;
      }
      if (g.listSections) sectionsHtml += buildListSectionsHtml(g.listSections);
      if (g.custom) sectionsHtml += `<div class="zkss-root" data-zkss="${g.custom}"></div>`;
      sectionsHtml += '</div>';
    }

    const PANEL_CSS = `
      @keyframes zkSetFadeIn{from{opacity:0;transform:translateY(12px) scale(.97)}to{opacity:1;transform:translateY(0) scale(1)}}
      @keyframes zkSetBackdrop{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
      :host{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:auto;height:auto;background:transparent;animation:none;backdrop-filter:none;-webkit-backdrop-filter:none;z-index:2147483646;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,"PingFang SC","Microsoft YaHei",sans-serif;display:block;pointer-events:none}
      :host *{box-sizing:border-box}
      @media (prefers-reduced-motion: reduce){ :host, :host *{animation:none!important;transition:none!important} }
      #zk-set-settings-box{width:980px;max-width:96vw;height:720px;max-height:94vh;pointer-events:auto;background:rgba(255,255,255,.98);border-radius:20px;box-shadow:0 32px 100px rgba(0,0,0,.42),0 0 0 1px rgba(255,255,255,.12) inset,0 0 80px rgba(22,119,255,.06);display:flex;overflow:hidden;color:#1f2937;border:1px solid rgba(255,255,255,.15)}
      #zk-set-settings-sidebar{width:200px;background:linear-gradient(180deg,#0f172a 0%,#1e293b 50%,#0f172a 100%);color:#94a3b8;flex-shrink:0;overflow-y:auto;display:flex;flex-direction:column;position:relative}
      #zk-set-settings-sidebar:before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent,rgba(22,119,255,.08),transparent);pointer-events:none}
      #zk-set-settings-sidebar .zk-set-logo{padding:26px 20px 18px;font-size:16px;font-weight:700;color:#fff;border-bottom:1px solid rgba(255,255,255,.06);display:flex;align-items:center;gap:10px;position:relative;z-index:1}
      #zk-set-settings-sidebar .zk-set-logo .zk-set-ver{margin-left:auto;font-size:10px;color:#7dd3fc;font-weight:500;background:rgba(22,119,255,.18);padding:3px 10px;border-radius:12px;border:1px solid rgba(125,211,252,.2)}
      #zk-set-settings-sidebar .zk-set-cat{padding:14px 20px;cursor:pointer;border-left:3px solid transparent;transition:all .22s cubic-bezier(.4,0,.2,1);font-size:13px;display:flex;align-items:center;gap:12px;position:relative;z-index:1;margin:2px 8px;border-radius:0 10px 10px 0}
      #zk-set-settings-sidebar .zk-set-cat:hover{background:rgba(255,255,255,.06);color:#e2e8f0;transform:translateX(2px)}
      #zk-set-settings-sidebar .zk-set-cat.active{background:linear-gradient(90deg,rgba(22,119,255,.22),rgba(22,119,255,.08));color:#fff;border-left-color:#38bdf8;font-weight:600;box-shadow:0 4px 20px rgba(22,119,255,.15)}
      #zk-set-settings-sidebar .zk-set-cat .zk-set-cat-icon{font-size:16px;width:26px;text-align:center;filter:drop-shadow(0 0 6px rgba(56,189,248,.35))}
      
      #zk-set-settings-main{flex:1 1 auto;display:flex;flex-direction:column;min-width:0;min-height:0;background:linear-gradient(180deg,#f8fafc 0%,#f1f5f9 100%)}
      #zk-set-settings-header{padding:18px 26px;border-bottom:1px solid rgba(255,255,255,.35);display:flex;justify-content:space-between;align-items:center;background:transparent;position:relative;z-index:2}
      #zk-set-settings-header h2{margin:0;font-size:18px;color:#0f172a;font-weight:700;letter-spacing:-.3px}
      #zk-set-settings-close{width:36px;height:36px;border:none;background:#f1f5f9;font-size:22px;line-height:36px;cursor:pointer;color:#64748b;border-radius:50%;transition:all .2s;display:flex;align-items:center;justify-content:center}
      #zk-set-settings-close:hover{background:#e2e8f0;color:#0f172a;transform:rotate(90deg)}
      .zk-set-search{flex:1;display:flex;align-items:center;gap:8px;background:#f1f5f9;border:1px solid #e2e8f0;border-radius:999px;height:36px;padding:0 12px;max-width:340px;margin:0 14px}
      .zk-set-search input{flex:1;border:none;background:transparent;outline:none;font-size:13px;color:#1e293b;min-width:0}
      .zk-set-search input::-webkit-search-cancel-button{display:none}
      #zk-set-search-clear{display:none;border:none;background:transparent;color:#94a3b8;font-size:18px;cursor:pointer;line-height:20px;width:20px;height:20px;border-radius:50%;text-align:center;padding:0}
      #zk-set-search-clear.show{display:block}
      .zk-set-search-note{padding:12px 26px;color:#64748b;font-size:13px;background:rgba(22,119,255,.05);border-bottom:1px solid #e2e8f0}
      #zk-set-settings-body{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:26px;position:relative}
      #zk-set-settings-body::-webkit-scrollbar{width:6px}
      #zk-set-settings-body::-webkit-scrollbar-track{background:transparent}
      #zk-set-settings-body::-webkit-scrollbar-thumb{background:#cbd5e1;border-radius:3px}
      #zk-set-settings-footer{padding:16px 26px;border-top:1px solid #e2e8f0;display:flex;gap:10px;justify-content:space-between;align-items:center;background:#fff;white-space:nowrap}
      #zk-set-settings-footer .zk-set-status{font-size:12px;color:#64748b;display:flex;align-items:center;gap:6px}
      #zk-set-settings-footer .zk-set-status .zk-set-auto{margin-left:4px;padding:3px 10px;border-radius:12px;background:rgba(34,197,94,.14);color:#15803d;font-weight:600;border:1px solid rgba(34,197,94,.26)}
    #zk-set-settings-box.zk-nc-dark #zk-set-settings-footer .zk-set-status .zk-set-auto{background:rgba(34,197,94,.16);color:#6ee7a0;border-color:rgba(34,197,94,.34)}
    .zk-set-preset-chip{border-color:var(--nc-card-bd)!important;box-shadow:0 0 0 1px var(--nc-card-bd)!important}
    .zk-set-preset-chip.active{box-shadow:0 0 0 2px var(--nc-accent)!important}
      .zk-set-group{margin-bottom:26px;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.42);border-radius:16px;padding:22px 26px;box-shadow:0 4px 20px rgba(15,23,42,.04),0 1px 3px rgba(15,23,42,.03);transition:box-shadow .25s ease,transform .25s ease}
      .zk-set-group:hover{box-shadow:0 8px 30px rgba(15,23,42,.07);transform:translateY(-1px)}
      .zk-set-group-title{font-size:14px;line-height:1.45;font-weight:700;color:#0f172a;margin-bottom:16px;display:flex;align-items:center;gap:10px}
      .zk-set-group-title-text{flex:1;min-width:0;line-height:1.45;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .zk-set-group-title:before{content:'';display:inline-block;width:5px;height:18px;background:linear-gradient(180deg,#1677ff,#38bdf8);border-radius:3px}
      .zk-set-group-title .zk-set-group-toggle{margin-left:auto;font-weight:500;font-size:11px;color:#1677ff;background:rgba(22,119,255,.06);border:1px solid rgba(22,119,255,.2);border-radius:6px;padding:4px 12px;cursor:pointer;transition:all .2s}
      .zk-set-group-title .zk-set-group-toggle:hover{background:#1677ff;color:#fff;box-shadow:0 2px 8px rgba(22,119,255,.25)}
      
      .zk-set-group-body{display:grid;grid-template-rows:1fr;transition:grid-template-rows .3s cubic-bezier(.4,0,.2,1);min-height:0}
      .zk-set-group.collapsed .zk-set-group-body{grid-template-rows:0fr}
      .zk-set-group-inner{overflow:hidden;min-height:0}
      .zk-set-group-title{cursor:pointer;user-select:none}
      .zk-set-chevron{width:16px;height:16px;flex:0 0 auto;margin-right:2px;color:#94a3b8;transition:transform .3s cubic-bezier(.4,0,.2,1)}
      .zk-set-group.collapsed .zk-set-chevron{transform:rotate(-90deg)}
      .zk-set-gicon{width:17px;height:17px;flex:0 0 auto;margin-right:3px;stroke:#0f172a;stroke-width:1.7;fill:none;stroke-linecap:round;stroke-linejoin:round;opacity:.72}
      #zk-set-settings-box :focus-visible{outline:2px solid rgba(22,119,255,.55);outline-offset:2px;border-radius:6px}
      #zk-set-settings-box .zk-set-switch input:focus-visible + .zk-set-slider{box-shadow:inset 0 1px 3px rgba(0,0,0,.1),0 0 0 3px rgba(22,119,255,.35)}
      #zk-set-settings-sidebar .zk-set-cat:focus-visible{outline:2px solid rgba(56,189,248,.6);outline-offset:-2px}
      .zk-set-row{display:flex;align-items:center;justify-content:space-between;padding:14px 0;border-bottom:1px solid #f1f5f9;transition:background .15s ease}
      .zk-set-row:last-child{border-bottom:none}
      .zk-set-row:hover{background:rgba(241,245,249,.5)}
      .zk-set-row-info{flex:1;min-width:0;margin-right:24px}
      .zk-set-row-label{font-size:14px;color:#1e293b;margin-bottom:4px;font-weight:600;display:flex;align-items:center;gap:6px;flex-wrap:wrap}
      .zk-set-row-desc{font-size:12px;color:#64748b;line-height:1.5}
      
      .zk-set-row > .zk-set-select,.zk-set-row > .zk-set-text{flex:none;width:260px;max-width:260px}
      .zk-set-row > .zk-set-range{flex:none;width:210px}
      .zk-set-row > .zk-set-switch{flex:none}
      .zk-set-site-ov{width:68px;box-sizing:border-box;text-align:center;margin-left:8px;flex:none;font-size:11px;line-height:1;padding:5px 0;border:1px solid #cbd5e1;border-radius:6px;background:#f8fafc;color:#475569;cursor:pointer;transition:all .15s;font-weight:500}
      .zk-set-site-ov-empty{border-color:transparent;background:transparent;pointer-events:none;visibility:hidden}
      .zk-set-site-ov:hover{background:#eef2ff;border-color:#a5b4fc;color:#4338ca}
      .zk-set-site-ov.on-skip{background:#fef2f2;border-color:#fca5a5;color:#dc2626}
      .zk-set-site-ov.on-force{background:#ecfdf5;border-color:#6ee7b7;color:#059669}
      .zk-set-switch{position:relative;display:inline-block;width:48px;height:26px;flex-shrink:0}
      .zk-set-switch input{opacity:0;width:0;height:0}
      .zk-set-slider{position:absolute;cursor:pointer;top:0;left:0;right:0;bottom:0;background:#cbd5e1;transition:.25s cubic-bezier(.34,1.56,.64,1);border-radius:26px;box-shadow:inset 0 1px 3px rgba(0,0,0,.1)}
      .zk-set-slider:before{position:absolute;content:"";height:20px;width:20px;left:3px;bottom:3px;background:linear-gradient(180deg,#fff,#f1f5f9);transition:.25s cubic-bezier(.34,1.56,.64,1);border-radius:50%;box-shadow:0 2px 5px rgba(0,0,0,.2)}
      .zk-set-switch input:checked+.zk-set-slider{background:linear-gradient(90deg,#1677ff,#38bdf8)}
      .zk-set-switch input:checked+.zk-set-slider:before{transform:translateX(22px)}
      .zk-set-switch input:focus+.zk-set-slider{box-shadow:inset 0 1px 3px rgba(0,0,0,.1),0 0 0 3px rgba(22,119,255,.15)}
      .zk-set-list{border:1px solid #e2e8f0;border-radius:12px;padding:12px;background:#f8fafc;min-height:52px}
      .zk-set-items:empty:after{content:'暂无条目';color:#94a3b8;font-size:12px;display:block;text-align:center;padding:16px 0}
      .zk-set-list-item{display:flex;justify-content:space-between;align-items:center;padding:9px 12px;background:#fff;border:1px solid #e2e8f0;border-radius:10px;margin-bottom:8px;font-size:12px;transition:all .2s;box-shadow:0 1px 2px rgba(15,23,42,.03)}
      .zk-set-list-item:last-child{margin-bottom:0}
      .zk-set-list-item:hover{border-color:#1677ff;box-shadow:0 2px 8px rgba(22,119,255,.08)}
      .zk-set-list-item span.zk-set-list-val{flex:1;min-width:0;word-break:break-all;line-height:1.5;color:#334155}
      .zk-set-list-item .zk-set-list-ops{display:flex;gap:5px;flex:0 0 auto;align-items:center;margin-left:8px}
      .zk-set-list-item .zk-set-list-btn{border:1px solid #e2e8f0;background:#f8fafc;color:#64748b;padding:3px 9px;border-radius:6px;cursor:pointer;font-size:11px;flex-shrink:0;margin-left:0;transition:all .18s;font-weight:500;line-height:1.5}
      .zk-set-list-item .zk-set-list-btn:hover{background:#1677ff;color:#fff;border-color:#1677ff}
      .zk-set-list-item .zk-set-list-btn.danger:hover{background:#ef4444;border-color:#ef4444;color:#fff}
      .zk-set-list-item .zk-set-list-btn.ok{background:#1677ff;border-color:#1677ff;color:#fff}
      .zk-set-list-item.editing{background:#f0f7ff;border-color:#93c5fd}
      .zk-set-list-item .zk-set-list-edit{flex:1;min-width:0;font-size:12px;color:#0f172a;border:1px solid #93c5fd;border-radius:6px;padding:4px 8px;outline:none;background:#fff;font-family:inherit}
      .zk-set-list-item .zk-set-list-edit:focus{box-shadow:0 0 0 3px rgba(22,119,255,.12)}
      .zk-set-list-empty{font-size:12px;color:#94a3b8;padding:4px 2px}
      
      .zk-set-sub{font-size:12px;font-weight:600;color:#475569;margin:0 0 6px}
      .zk-set-list + .zk-set-sub,.zk-set-row + .zk-set-sub{margin-top:14px}
      .zk-set-add{display:flex;gap:10px;margin-top:10px}
      .zk-set-add input{flex:1;padding:9px 14px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;outline:none;transition:all .2s;background:#fff}
      .zk-set-add input:focus{border-color:#1677ff;box-shadow:0 0 0 3px rgba(22,119,255,.1)}
      .zk-set-add button{background:linear-gradient(90deg,#1677ff,#38bdf8);color:#fff;border:none;padding:9px 18px;border-radius:8px;cursor:pointer;font-size:13px;font-weight:500;transition:all .2s;box-shadow:0 2px 8px rgba(22,119,255,.2)}
      .zk-set-add button:hover{transform:translateY(-1px);box-shadow:0 4px 12px rgba(22,119,255,.3)}
      
      .zk-set-add .zk-set-add-batch{background:#fff;color:#475569;border:1px solid #cbd5e1;box-shadow:none;font-weight:500;white-space:nowrap}
      .zk-set-add .zk-set-add-batch:hover{background:#f8fafc;border-color:#1677ff;color:#1677ff;transform:none;box-shadow:none}
      .zk-set-add .zk-set-add-batch.active{background:#eff6ff;border-color:#1677ff;color:#1677ff}
      .zk-set-import{margin-top:10px;padding:12px;border:1px solid #cbd5e1;border-radius:10px;background:#fff}
      .zk-set-import[hidden]{display:none}
      .zk-set-import-ta{width:100%;min-height:104px;resize:vertical;padding:9px 12px;border:1px solid #cbd5e1;border-radius:8px;font-size:12px;line-height:1.7;font-family:ui-monospace,Menlo,Consolas,monospace;outline:none;color:#0f172a;background:#fff;transition:border-color .2s,box-shadow .2s}
      .zk-set-import-ta:focus{border-color:#1677ff;box-shadow:0 0 0 3px rgba(22,119,255,.1)}
      .zk-set-import-bar{display:flex;align-items:center;gap:8px;margin-top:9px;flex-wrap:wrap}
      .zk-set-import-mini{border:1px solid #cbd5e1;background:#f8fafc;color:#475569;padding:6px 12px;border-radius:7px;cursor:pointer;font-size:12px;font-weight:500;transition:all .18s;line-height:1.5;font-family:inherit}
      .zk-set-import-mini:hover{border-color:#1677ff;color:#1677ff;background:#fff}
      .zk-set-import-mini:focus-visible{outline:2px solid #1677ff;outline-offset:2px}
      .zk-set-import-file{display:inline-block;border:1px solid #cbd5e1;background:#f8fafc;color:#475569;padding:6px 12px;border-radius:7px;cursor:pointer;font-size:12px;font-weight:500;transition:all .18s;line-height:1.5}
      .zk-set-import-file:hover{border-color:#1677ff;color:#1677ff;background:#fff}
      .zk-set-import-file input{display:none}
      .zk-set-import-count{font-size:12px;color:#64748b}
      .zk-set-import-count b{color:#1677ff;font-weight:600}
      .zk-set-import-spacer{flex:1;min-width:0}
      .zk-set-import-go{border:none;background:linear-gradient(90deg,#1677ff,#38bdf8);color:#fff;padding:6px 16px;border-radius:7px;cursor:pointer;font-size:12px;font-weight:600;box-shadow:0 2px 8px rgba(22,119,255,.2);transition:all .18s;font-family:inherit}
      .zk-set-import-go:hover{transform:translateY(-1px);box-shadow:0 4px 12px rgba(22,119,255,.3)}
      .zk-set-import-go:focus-visible{outline:2px solid #1677ff;outline-offset:2px}
      .zk-set-list-actions{display:flex;gap:10px;margin-top:10px}
      .zk-set-list-action-btn{border:1px solid #cbd5e1;background:#fff;color:#475569;padding:8px 14px;border-radius:8px;cursor:pointer;font-size:12px;font-weight:500;transition:all .2s}
      .zk-set-list-action-btn:hover{border-color:#1677ff;color:#1677ff}
      .zk-set-btn{background:linear-gradient(90deg,#1677ff,#38bdf8);color:#fff;border:none;padding:9px 18px;border-radius:8px;cursor:pointer;font-size:13px;font-weight:500;transition:all .2s;box-shadow:0 2px 8px rgba(22,119,255,.18)}
      .zk-set-btn:hover{transform:translateY(-1px);box-shadow:0 4px 12px rgba(22,119,255,.28)}
      .zk-set-btn.secondary{background:#fff;color:#475569;border:1px solid #cbd5e1;box-shadow:0 1px 2px rgba(15,23,42,.04)}
      .zk-set-btn.secondary:hover{background:#f8fafc;color:#0f172a;border-color:#94a3b8}
      .zk-set-btn.danger{background:transparent;color:#94a3b8;border:1px solid #e2e8f0;box-shadow:none}
      .zk-set-btn.danger:hover{background:#fef2f2;color:#ef4444;border-color:#fecaca}
      .zk-set-color{display:flex;align-items:center;gap:10px;flex-shrink:0}
      
      .zk-set-select,.zk-set-text{padding:8px 12px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;outline:none;max-width:240px;background:#fff;color:#1e293b;transition:all .2s}
      .zk-set-select:focus,.zk-set-text:focus{border-color:#1677ff;box-shadow:0 0 0 3px rgba(22,119,255,.1)}
      
      .zk-set-range{display:flex;align-items:center;gap:8px;flex-shrink:0;width:210px}
      .zk-set-range input[type=range]{flex:1;min-width:0;-webkit-appearance:none;appearance:none;height:5px;border-radius:3px;outline:none;background:linear-gradient(90deg,#1677ff,#38bdf8);cursor:pointer}
      .zk-set-range input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:15px;height:15px;border-radius:50%;background:#fff;border:2px solid #1677ff;box-shadow:0 1px 3px rgba(0,0,0,.24);cursor:pointer}
      .zk-set-range input[type=range]::-moz-range-thumb{width:13px;height:13px;border:2px solid #1677ff;border-radius:50%;background:#fff;cursor:pointer}
      .zk-set-range-val{min-width:38px;text-align:right;font-size:12.5px;font-weight:700;color:#1677ff;font-variant-numeric:tabular-nums;flex:none}
      .zk-set-range-reset{flex:none;font-size:11px;line-height:1;padding:4px 7px;border:1px solid #cbd5e1;border-radius:6px;background:#f8fafc;color:#475569;cursor:pointer;transition:all .15s;font-family:inherit}
      .zk-set-range-reset:hover{background:#eef2ff;border-color:#a5b4fc;color:#4338ca}
      .zk-set-preset-btn{flex-shrink:0;margin-left:8px;padding:0 12px;height:34px;border:1px solid #1677ff;background:rgba(22,119,255,.06);color:#1677ff;border-radius:8px;font-size:12px;cursor:pointer;white-space:nowrap;transition:background .2s,color .2s;text-decoration:none;display:inline-flex;align-items:center;justify-content:center}
      .zk-set-preset-btn:hover{background:#1677ff;color:#fff}
      .zk-set-color input[type="color"]{width:42px;height:34px;border:2px solid #e2e8f0;border-radius:8px;padding:0;cursor:pointer;background:transparent;transition:border .2s}
      .zk-set-color input[type="color"]:hover{border-color:#1677ff}
      .zk-set-color-wrap{display:flex;flex-direction:column;align-items:flex-end;gap:8px;flex-shrink:0}
      .zk-set-presets{display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end;max-width:360px}
      .zk-set-preset-chip{width:26px;height:26px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px #cbd5e1;cursor:pointer;padding:0;transition:transform .15s,box-shadow .15s;outline:none}
      .zk-set-preset-chip:hover{transform:scale(1.18);box-shadow:0 0 0 1px #94a3b8,0 3px 8px rgba(0,0,0,.18)}
      .zk-set-preset-chip:focus-visible{box-shadow:0 0 0 2px #1677ff}
      .zk-set-preset-chip.active{box-shadow:0 0 0 2px #1677ff,0 0 0 4px rgba(22,119,255,.18)}
      .zk-set-section{display:none;animation:zkSetSectionIn .25s ease}
      .zk-set-section.active{display:block}
      @keyframes zkSetSectionIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
      .zk-set-help{display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;border-radius:50%;background:linear-gradient(135deg,#1677ff,#38bdf8);color:#fff;font-size:10px;font-weight:700;font-family:Georgia,serif;cursor:pointer;margin-left:6px;flex-shrink:0;vertical-align:middle;transition:all .2s;box-shadow:0 2px 5px rgba(22,119,255,.2)}
      .zk-set-help:hover{transform:scale(1.1);box-shadow:0 3px 8px rgba(22,119,255,.3)}
      
      #zk-set-help-backdrop{position:fixed;inset:0;background:rgba(15,23,42,.45);z-index:${NC_Z_TOP};display:none;align-items:center;justify-content:center;padding:20px;backdrop-filter:blur(14px) saturate(1.3);pointer-events:auto;border-radius:20px;overflow:hidden}
      #zk-set-help-backdrop.show{display:flex}
      
      #zk-set-help-pop{position:relative;width:440px;max-width:92vw;max-height:74vh;overflow-y:auto;background:var(--nc-pop);backdrop-filter:blur(28px) saturate(1.7);-webkit-backdrop-filter:blur(28px) saturate(1.7);border-radius:18px;box-shadow:0 24px 80px rgba(15,23,42,.30),0 0 0 1px rgba(255,255,255,.35) inset,0 1px 0 rgba(255,255,255,.55) inset;border:1px solid var(--nc-card-bd);animation:zkSetFadeIn .25s ease;text-align:left;direction:ltr;color:var(--nc-ink)}
      #zk-set-help-pop .zk-set-help-head{padding:13px 18px;background:linear-gradient(90deg,var(--nc-side-hl),rgba(56,189,248,.07));color:var(--nc-accent);font-weight:700;font-size:14px;display:flex;justify-content:space-between;align-items:center;gap:10px;border-radius:18px 18px 0 0;position:sticky;top:0;backdrop-filter:blur(24px) saturate(1.6);-webkit-backdrop-filter:blur(24px) saturate(1.6);border-bottom:1px solid var(--nc-card-bd);box-shadow:0 1px 0 rgba(15,23,42,.04)}
      #zk-set-help-pop .zk-set-help-head button{background:var(--nc-btn);border:1px solid var(--nc-btn-bd);color:var(--nc-ink2);width:26px;height:26px;border-radius:50%;cursor:pointer;font-size:15px;line-height:22px;flex-shrink:0;transition:all .2s;backdrop-filter:blur(8px)}
      #zk-set-help-pop .zk-set-help-head button:hover{background:var(--nc-row-hv);color:var(--nc-accent);transform:rotate(90deg)}
      #zk-set-help-pop .zk-set-help-body{padding:14px 16px 16px}
      #zk-set-help-pop .zk-set-help-sec{margin-bottom:10px;padding:10px 13px;border:1px solid var(--nc-card-bd);border-radius:12px;background:var(--nc-card);box-shadow:0 1px 3px rgba(15,23,42,.04)}
      #zk-set-help-pop .zk-set-help-sec:last-child{margin-bottom:0}
      #zk-set-help-pop .zk-set-help-sec h4{margin:0 0 6px;font-size:12.5px;color:var(--nc-accent);display:flex;align-items:center;gap:7px;font-weight:700;letter-spacing:.3px}
      #zk-set-help-pop .zk-set-help-sec h4:before{content:'';display:inline-block;width:6px;height:6px;border-radius:50%;background:linear-gradient(135deg,var(--nc-accent),var(--nc-accent2));box-shadow:0 0 6px var(--nc-glow)}
      #zk-set-help-pop .zk-set-help-sec p{margin:0;font-size:12.5px;color:var(--nc-ink2);line-height:1.75;word-break:break-word}
      #zk-set-help-pop .zk-set-help-sec p b{color:var(--nc-accent);font-weight:700}
      #zk-set-help-pop code{background:var(--nc-side-hl);border:1px solid var(--nc-card-bd);color:var(--nc-accent);border-radius:5px;padding:1px 5px;font-size:11.5px}
      
      .zkss-root{font-size:13px}
      .zkss-hint-inline{margin-left:auto;font-size:11px;font-weight:400;color:#1677ff;opacity:.75}
      .zkss-actions{display:flex;gap:8px;margin-bottom:12px}
      .zkss-btn{border:none;background:linear-gradient(135deg,#1677ff,#3b8dff);color:#fff;padding:8px 16px;border-radius:10px;cursor:pointer;font-size:13px;font-weight:500;box-shadow:0 2px 8px rgba(22,119,255,.22);transition:transform .18s cubic-bezier(.25,.8,.25,1),box-shadow .18s,filter .18s}
      .zkss-btn:hover{transform:translateY(-1px);box-shadow:0 6px 18px rgba(22,119,255,.32);filter:brightness(1.06)}
      .zkss-btn:active{transform:translateY(0);box-shadow:0 2px 6px rgba(22,119,255,.22)}
      .zkss-etable{border:1px solid #e6e8eb;border-radius:8px;overflow:hidden;background:#fff}
      .zkss-ehead,.zkss-erow{display:grid;grid-template-columns:54px 1.1fr 2fr 1.5fr 124px;align-items:center;gap:8px;padding:8px 10px}
      .zkss-ehead{background:#f5f7fa;font-size:12px;font-weight:600;color:#555;border-bottom:1px solid #e6e8eb}
      .zkss-erow{border-bottom:1px solid #f0f0f0}
      .zkss-erow:last-child{border-bottom:none}
      .zkss-erow input{width:100%;padding:6px 8px;border:1px solid #ddd;border-radius:6px;font-size:12px;box-sizing:border-box;outline:none}
      .zkss-erow input:focus{border-color:#1677ff}
      
      @media (max-width:640px){
        
        :host{left:0;top:0;transform:none;width:100vw;height:100vh;height:100dvh}
        #zk-set-settings-box{flex-direction:column;width:100%;height:100%;max-width:none;max-height:none;border-radius:0;padding-top:env(safe-area-inset-top,0px)}
        #zk-set-help-backdrop{border-radius:0;padding:0}
        
        #zk-set-settings-box #zk-set-settings-sidebar{position:fixed!important;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));width:auto!important;height:68px;flex-direction:row!important;align-items:stretch;overflow-x:auto;overflow-y:hidden;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding:6px;gap:2px;border-radius:999px!important;background:var(--nc-bar)!important;backdrop-filter:blur(24px) saturate(1.7);-webkit-backdrop-filter:blur(24px) saturate(1.7);border:1px solid var(--nc-card-bd);box-shadow:0 18px 44px -12px var(--nc-shadow),inset 0 1px 0 rgba(255,255,255,.55),inset 0 -1px 0 rgba(255,255,255,.18)!important;z-index:6}
        #zk-set-settings-sidebar::-webkit-scrollbar{display:none}
        #zk-set-settings-sidebar:before{display:none}
        #zk-set-settings-sidebar .zk-set-logo{display:none}
        #zk-set-settings-sidebar .zk-set-cat{flex:0 0 auto;min-width:60px;margin:0;padding:5px 6px;flex-direction:column;align-items:center;justify-content:center;gap:2px;white-space:nowrap;border-left:none;border-radius:999px!important;font-size:11px;line-height:1.2}
        #zk-set-settings-sidebar .zk-set-cat .zk-ic{width:24px;height:24px;border-radius:8px}
        #zk-set-settings-sidebar .zk-set-cat.active{border-left:none;box-shadow:inset 0 1px 0 rgba(255,255,255,.45)!important}
        
        #zk-set-settings-header .zk-ui-dock{margin:0;flex:none;align-self:center}
        #zk-set-settings-main{flex:1 1 auto;min-width:0;min-height:0}
        
        #zk-set-settings-body{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;padding:16px 14px calc(96px + env(safe-area-inset-bottom,0px))}
        #zk-set-settings-header{flex:0 0 auto;padding:14px 16px;gap:8px}
        #zk-set-settings-footer{padding:14px 16px calc(14px + env(safe-area-inset-bottom,0px));flex-wrap:wrap;white-space:normal}
        
        #zk-set-settings-main .zk-set-to-top{right:16px;bottom:calc(92px + env(safe-area-inset-bottom,0px))}
        
        #zk-set-settings-header h2{font-size:16px;white-space:nowrap;flex:none}
        
        .zk-set-search{margin:0 8px;min-width:0}
        #zk-set-settings-close{flex:none}
        .zk-set-group{padding:14px 14px;margin-bottom:14px}
        .zk-set-row{padding:13px 0}
        .zk-set-row-label{font-size:14px}
        .zk-set-select,.zk-set-text{font-size:16px}
        
        #zk-set-search{font-size:16px}
        .zk-set-switch{width:52px;height:30px}
        .zk-set-slider:before{height:24px;width:24px}
        .zk-set-select,.zk-set-text{max-width:none;width:100%}
        
        #zk-set-settings-box .zk-set-row > .zk-sel,#zk-set-settings-box .zk-set-row > .zk-set-select,#zk-set-settings-box .zk-set-row > .zk-set-text{width:auto;max-width:none;flex:1;min-width:0}
        
        .zk-set-site-ov-empty{display:none}
        .zk-set-row > .zk-set-range{width:auto;flex:1;min-width:0}
        .zk-set-list-item{font-size:13px;padding:9px 10px}
        .zk-set-color input[type="color"]{width:46px;height:34px}
        .zkss-etable{grid-template-columns:40px 1fr 1.3fr 1.3fr 104px}
        .zkss-field label{font-size:14px}
        .zkss-field{flex-wrap:wrap}
        .zkss-field > label{min-width:auto;flex-basis:auto}
        .zkss-field select,.zkss-field input[type=text]{font-size:16px;max-width:none}
        
        .zkss-field select,.zkss-field input[type=text],.zkcs-field input[type=text],.zkcs-field input[type=password],.zkcs-type{flex:1 1 auto;min-width:0;width:auto;max-width:none}
        .zkcs-field{flex-wrap:wrap}
        .zkcs-field > label{min-width:auto;flex-basis:auto}
        .zkss-btn{padding:9px 16px;font-size:14px}
        #zk-set-help-pop .zk-set-help-body{padding:14px}
      }
      @media (hover:none){
        .zk-set-group-title .zk-set-group-toggle:hover{background:transparent}
        .zk-set-list-item:hover{border-color:#eee}
        .zk-set-help:hover{background:#1677ff}
        .zk-set-cat:hover{background:transparent;color:#b8c7ce}
        .zkss-btn:hover{transform:none;filter:none}
      }
      .zkss-eicon{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
      .zkss-eicon .zkss-ico{flex:1;min-width:70px;min-width:0;padding:6px 8px;border:1px solid #ddd;border-radius:6px;font-size:12px;outline:none;transition:border .2s}
      .zkss-eicon .zkss-ico:focus{border-color:#1677ff}
      .zkss-ico-prev{width:26px;height:26px;flex-shrink:0;display:flex;align-items:center;justify-content:center;background:#f2f3f5;border-radius:6px;overflow:hidden}
      .zkss-ico-prev svg,.zkss-ico-prev img{width:20px;height:20px}
      .zkss-ico-acts{display:flex;flex-direction:column;gap:3px;margin-left:2px}
      .zkss-ico-acts button{border:1px solid #d7e3f4;background:#f4f9ff;color:#1677ff;border-radius:5px;padding:3px 7px;cursor:pointer;font-size:11px;white-space:nowrap;transition:all .15s}
      .zkss-ico-acts button:hover:not(:disabled){background:#1677ff;color:#fff}
      .zkss-ico-acts button:disabled{opacity:.4;cursor:wait}
      .zkss-eops{display:flex;gap:4px;align-items:center}
      .zkss-eops button{border:1px solid #e0e0e0;background:#fff;color:#555;border-radius:5px;padding:3px 8px;cursor:pointer;font-size:12px;transition:all .15s}
      .zkss-eops button:hover{border-color:#1677ff;color:#1677ff}
      .zkss-eops button:disabled{opacity:.35;cursor:not-allowed}
      .zkss-eops .zkss-del{color:#ff5252;border-color:#ffd5d5}
      .zkss-eops .zkss-del:hover{background:#fff5f5;color:#ff5252;border-color:#ff5252}
      .zkss-empty{padding:24px;text-align:center;color:#999;font-size:12px}
      .zkss-sw{width:44px;height:24px;background:var(--nc-sw-off);border-radius:24px;position:relative;cursor:pointer;transition:background .22s;flex-shrink:0;box-shadow:inset 0 1px 3px var(--nc-sw-in),0 0 0 1px rgba(15,42,74,.06)}
      .zkss-sw i{position:absolute;width:18px;height:18px;background:#fff;border-radius:50%;top:3px;left:3px;transition:left .22s cubic-bezier(.34,1.56,.64,1),box-shadow .22s;box-shadow:0 1px 3px rgba(15,42,74,.28)}
      .zkss-sw.on{background:linear-gradient(90deg,var(--nc-accent),var(--nc-accent2));box-shadow:inset 0 1px 3px rgba(0,0,0,.16),0 2px 8px var(--nc-glow)}
      .zkss-sw.on i{left:23px}
      .zkss-field{display:flex;align-items:flex-start;gap:10px;margin-bottom:12px}
      
      .zkss-field > label{font-weight:600;font-size:13px;flex:0 0 132px;min-width:132px;line-height:1.45;text-align:left;justify-content:flex-start}
      .zkss-field select,.zkss-field input[type=text]{padding:6px 10px;border:1px solid #ddd;border-radius:6px;font-size:13px;outline:none;background:#fff;color:#333;text-align:left;flex:0 0 320px;max-width:320px;box-sizing:border-box}
      .zkss-field select:focus,.zkss-field input:focus{border-color:#1677ff}
      
      .zkss-field.zkss-inline > label{flex:0 0 132px;min-width:132px}
      .zkss-field input[type=range]{flex:1;max-width:320px;-webkit-appearance:none;height:6px;background:#e6e8eb;border-radius:3px;outline:none}
      .zkss-field input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;background:#1677ff;border-radius:50%;cursor:pointer}
      .zkss-val{color:#1677ff;font-weight:600;min-width:auto!important}
      .zkss-tip{font-size:11px;color:#999}
      .zkss-note{margin-top:10px;color:#666;font-size:12px;line-height:1.7;background:#f7f9fc;border-radius:8px;padding:12px}
      
      .zkss-subline{margin:14px 0 8px;padding-top:10px;border-top:1px dashed #dbe6f3;font-size:12px;font-weight:700;color:#3b5170}
      .zkss-pv{margin:12px 0 4px}
      .zkss-pv-stage{position:relative;border-radius:12px;overflow:hidden;border:1px solid var(--nc-card-bd);padding:11px 13px;display:flex;flex-direction:column;gap:10px;
        background:linear-gradient(120deg,#e8f1fb 0%,#f7f2ec 38%,#eef7f0 66%,#f3eefb 100%);transition:box-shadow .2s,border-color .2s}
      
      .zk-nc-dark .zkss-pv-stage{background:linear-gradient(120deg,#3b465c 0%,#44506a 38%,#3b4762 66%,#47405e 100%);border-color:rgba(150,185,225,.30)}
      .zk-nc-dark .zkss-pv-stage:before{opacity:.55}
      .zk-nc-dark .zkss-pv-tag{color:#9fb4cc}
      .zk-nc-dark .zkss-pv-sum{background:rgba(22,119,255,.20);border-color:rgba(96,165,250,.45);color:#a9c9ff}
      .zk-nc-dark .zkss-pv-cap{color:#8fa3b8}
      .zkss-pv-stage:before{content:'';position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(circle at 82% 22%,rgba(22,119,255,.20) 0 20px,transparent 21px),radial-gradient(circle at 92% 74%,rgba(239,68,68,.18) 0 24px,transparent 25px),radial-gradient(circle at 68% 92%,rgba(16,185,129,.18) 0 16px,transparent 17px)}
      .zkss-pv-row{position:relative;display:flex;align-items:center;gap:8px}
      
      .zkss-pv-cell{position:relative;flex:1 1 auto;min-width:0;min-height:44px}
      
      .zkss-pv-under{position:absolute;inset:0;padding:3px 9px;font-size:10.5px;line-height:1.55;color:#7b8ca3;
        overflow:hidden;white-space:normal;word-break:break-all}
      .zk-nc-dark .zkss-pv-under{color:#9fb2c8}
      .zkss-pv-tag{flex:0 0 68px;font-size:10.5px;font-weight:700;color:#64748b;letter-spacing:.02em}
      .zkss-pv-bar{position:absolute;left:6px;top:5px;z-index:1;display:flex;gap:5px;padding:5px;border-radius:10px;border:1px solid transparent;font-size:11px;font-weight:600;box-shadow:0 4px 14px rgba(0,0,0,.14)}
      .zkss-pv-bar span{padding:2px 7px;border-radius:6px;background:rgba(128,128,128,.18)}
      .zkss-pv-bar .zkss-pv-more{opacity:.6}
      .zkss-pv-trans{position:absolute;left:6px;top:5px;z-index:1;padding:7px 9px;border-radius:10px;border:1px solid transparent;font-size:11px;line-height:1.5;box-shadow:0 6px 18px rgba(0,0,0,.14);max-width:300px}
      .zkss-pv-trans b{display:block;font-size:11.5px;margin-bottom:2px}
      .zkss-pv-trans i{font-style:normal;opacity:.85}
      .zkss-pv-meta{margin-top:7px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
      .zkss-pv-sum{display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;background:rgba(22,119,255,.12);border:1px solid rgba(22,119,255,.28);font-size:12px;font-weight:700;color:var(--nc-accent);letter-spacing:.01em}
      .zkss-pv-cap{font-size:11px;color:var(--nc-ink4)}
      
      .zkss-pv-stage.pv-flash{animation:zk-pv-flash .45s ease}
      @keyframes zk-pv-flash{0%{box-shadow:0 0 0 0 rgba(22,119,255,.55)}60%{box-shadow:0 0 0 5px rgba(22,119,255,.10)}100%{box-shadow:0 0 0 0 rgba(22,119,255,0)}}
      .zkss-trfollow{color:#94a3b8}
      .zkss-note code{background:#eef2f7;padding:2px 6px;border-radius:4px;font-family:Consolas,monospace;color:#c7254e}
      
      .zkcs-field{display:flex;align-items:flex-start;gap:10px;margin-bottom:12px}
      .zkcs-field > label{font-weight:600;font-size:13px;flex:0 0 132px;min-width:132px;line-height:1.45;text-align:left}
      .zkcs-field input[type=text],.zkcs-field input[type=password]{padding:6px 10px;border:1px solid #ddd;border-radius:6px;font-size:13px;outline:none;background:#fff;color:#333;text-align:left;flex:0 0 320px;max-width:320px;box-sizing:border-box}
      .zkcs-field input:focus{border-color:#1677ff}
      .zkcs-field.zkcs-inline > label{flex:0 0 132px;min-width:132px}
      .zkcs-type{width:320px;flex:0 0 320px;padding:9px 12px;border:1px solid #e2e8f0;border-radius:8px;background:#fff;font-size:13px;color:#1f2937;text-align:left;box-sizing:border-box}
.zkcs-notice{margin:6px 0 10px;padding:10px 12px;background:#fff7ed;border:1px solid #fed7aa;border-radius:8px;color:#9a3412;font-size:12px;line-height:1.6}
.zkcs-notice code{background:#fff;border:1px solid #fed7aa;border-radius:4px;padding:1px 4px;font-family:monospace}
.zkcs-field .zkcs-tip{font-size:11px;color:#94a3b8;margin-top:4px;line-height:1.5;flex:1;min-width:0;text-align:left}
.zkcs-field input[type="password"].zkcs-inp{font-family:monospace}
.zkcs-actions{display:flex;flex-wrap:wrap;gap:10px;margin:16px 0 8px}
      .zkss-btn.danger{background:linear-gradient(135deg,#ff4d4f,#ff7875);box-shadow:0 2px 8px rgba(255,77,79,.22)}
      .zkss-btn.danger:hover{box-shadow:0 6px 18px rgba(255,77,79,.32);filter:brightness(1.06)}
      .zkcs-status{margin-top:8px;font-size:12px;color:#888}
      .zkcs-tip{font-size:11px;color:#999}
      .zkcs-note{margin-bottom:14px;color:#666;font-size:12px;line-height:1.7;background:#f7f9fc;border-radius:8px;padding:12px}
      
      .zk-about{font-size:13px}
      .zk-about-desc{font-size:13px;color:#475569;line-height:1.7;background:#eef4ff;border:1px solid #dbeafe;border-radius:10px;padding:12px 14px;margin:0 0 14px}
      .zk-about-desc b{color:#1677ff}
      .zk-about-intro{margin:0 0 14px;border:1px solid #e2e8f0;border-radius:10px;background:#f8fafc;overflow:hidden}
      .zk-about-intro>summary{cursor:pointer;padding:11px 14px;font-size:13px;font-weight:600;color:#334155;list-style:none;user-select:none}
      .zk-about-intro>summary::-webkit-details-marker{display:none}
      .zk-about-intro>summary:before{content:'▸ ';color:#94a3b8}
      .zk-about-intro[open]>summary:before{content:'▾ '}
      
      .zk-dash{margin:0 0 14px;border:1px solid #dbeafe;border-radius:12px;background:linear-gradient(180deg,#f8fbff 0%,#f3f8ff 100%);padding:14px 16px}
      .zk-dash-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px}
      .zk-dash-title{font-size:13px;font-weight:700;color:#0f172a}
      .zk-dash-title span{font-weight:400;color:#94a3b8;font-size:11px;margin-left:6px}
      .zk-dash-range{display:flex;gap:4px;flex-shrink:0}
      .zk-dash-range button{border:1px solid #dbeafe;background:#fff;color:#475569;font-size:11px;font-weight:600;padding:4px 10px;border-radius:7px;cursor:pointer;transition:background .15s,color .15s,border-color .15s}
      .zk-dash-range button:hover{background:#eff6ff}
      .zk-dash-range button.on{background:#1677ff;border-color:#1677ff;color:#fff}
      .zk-dash-cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-bottom:14px}
      .zk-dash-card{background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;min-width:0}
      .zk-dash-card-k{font-size:11px;color:#64748b;margin-bottom:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .zk-dash-card-v{font-size:20px;font-weight:700;color:#1677ff;line-height:1.15;font-variant-numeric:tabular-nums;word-break:break-all}
      .zk-dash-card-v.zk-dash-v-sm{font-size:15px}
      .zk-dash-card-u{font-size:11px;color:#94a3b8;font-weight:400;margin-left:2px}
      .zk-dash-grid{display:grid;grid-template-columns:190px minmax(0,1fr);gap:16px;align-items:start}
      .zk-dash-panel{background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:12px}
      .zk-dash-panel-t{font-size:12px;font-weight:600;color:#475569;margin-bottom:10px}
      .zk-dash-pie-wrap{display:flex;flex-direction:column;align-items:center;gap:10px}
      .zk-dash-pie{width:132px;height:132px;flex-shrink:0}
      .zk-dash-legend{width:100%;font-size:11px;color:#475569}
      .zk-dash-legend-row{display:flex;align-items:center;gap:6px;line-height:1.9}
      .zk-dash-dot{width:9px;height:9px;border-radius:3px;flex-shrink:0}
      .zk-dash-legend-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .zk-dash-legend-val{font-variant-numeric:tabular-nums;color:#0f172a;font-weight:600}
      .zk-dash-legend-pct{color:#94a3b8;width:38px;text-align:right;font-variant-numeric:tabular-nums}
      .zk-dash-line{width:100%;height:150px;display:block;overflow:visible}
      .zk-dash-axis{font-size:10px;fill:#94a3b8}
      .zk-dash-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:26px 16px;text-align:center;color:#94a3b8}
      .zk-dash-empty-icon{font-size:30px;line-height:1;opacity:.75}
      .zk-dash-empty-t{font-size:13px;font-weight:600;color:#64748b}
      .zk-dash-empty-d{font-size:11.5px;line-height:1.7;max-width:420px}
      .zk-dash-note{margin:12px 0 0;font-size:11px;color:#94a3b8;line-height:1.7}
      @media (max-width:720px){
        .zk-dash-grid{grid-template-columns:minmax(0,1fr)}
        .zk-dash-cards{grid-template-columns:repeat(2,minmax(0,1fr))}
        .zk-set-search{max-width:none;margin:0 8px}
      }
      .zk-about-a.open{display:block;animation:zkSetSectionIn .2s ease}
      
      .zk-fb{margin:0 0 14px;border:1px solid #dbeafe;border-radius:12px;background:linear-gradient(180deg,#f8fbff,#f3f8ff);padding:14px 16px}
      .zk-fb-desc{font-size:12px;color:#475569;line-height:1.7;margin:0 0 10px}
      .zk-fb-input{width:100%;min-height:64px;resize:vertical;border:1px solid #cbd5e1;border-radius:8px;padding:8px 10px;font-size:12.5px;line-height:1.6;outline:none;box-sizing:border-box;background:#fff;color:#1e293b;font-family:inherit}
      .zk-fb-input:focus{border-color:#1677ff;box-shadow:0 0 0 3px rgba(22,119,255,.1)}
      .zk-fb-opts{display:flex;flex-wrap:wrap;gap:6px 16px;margin:8px 0;font-size:12px;color:#475569}
      .zk-fb-opts label{display:inline-flex;align-items:center;gap:5px;cursor:pointer}
      .zk-fb-actions{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}
      .zk-fb-tip{margin:0 0 8px;font-size:11px;color:#64748b;line-height:1.7}
      .zk-fb-out{width:100%;min-height:180px;resize:vertical;border:1px solid #cbd5e1;border-radius:8px;padding:8px 10px;font-size:12px;font-family:Consolas,Menlo,monospace;line-height:1.55;background:#fff;color:#1e293b;box-sizing:border-box;white-space:pre;overflow:auto}
      .zk-fb-shot{margin-top:10px;border:1px dashed #93c5fd;border-radius:10px;padding:10px 12px;background:#fff;outline:none;cursor:pointer}
      .zk-fb-shot:focus{border-color:#1677ff;box-shadow:0 0 0 3px rgba(22,119,255,.1)}
      .zk-fb-shot-hint{font-size:12px;color:#475569;line-height:1.7}
      .zk-fb-shot-img{display:block;max-width:100%;max-height:240px;margin-top:8px;border-radius:8px;border:1px solid #e2e8f0}
      .zk-fb-shot-acts{display:flex;gap:8px;margin-top:8px}
      .zk-fb-privacy{margin:10px 0 0;font-size:11px;color:#94a3b8;line-height:1.7}
      
      #zk-set-settings-sidebar .zk-set-cat{cursor:grab}
      #zk-set-settings-sidebar .zk-set-cat:active{cursor:grabbing}
      #zk-set-settings-sidebar .zk-set-cat.dragging{opacity:.45;background:rgba(22,119,255,.18);border-left-color:#38bdf8;box-shadow:0 4px 20px rgba(22,119,255,.25)}
    `;

    const box = document.createElement('div');
    box.id = 'zk-set-cleaner-settings';
    const sr = box.attachShadow({ mode: 'open' });
    _panelSr = sr;

    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', '脚本设置');

    if (uiTheme() === 'dark') box.classList.add('zk-nc-dark');
    ncSyncUiDarkClass();
    const _prevFocus = document.activeElement;

    sr.addEventListener('keydown', function(e) {
      if (e.key !== 'Tab') return;
      const f = sr.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && sr.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && sr.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    setTimeout(() => { const c = sr.querySelector('#zk-set-settings-close'); if (c) c.focus(); }, 30);
    sr.innerHTML = '<style>' + PANEL_CSS + '</style>' + `
      <div id="zk-set-settings-box"${uiTheme() === 'dark' ? ' class="zk-nc-dark"' : ''}>
        <div class="zk-glass-blobs" aria-hidden="true"><i class="g1"></i><i class="g2"></i><i class="g3"></i><i class="g4"></i><i class="g5"></i></div>
        <div id="zk-set-settings-sidebar">
          <div class="zk-set-logo">${zkIconSvg('gear')}${t('panel.title').replace(/^[^\u4e00-\u9fa5A-Za-z0-9]+/u, '')}<span class="zk-set-ver">v${VERSION}</span></div>
          ${groups.map(g => `<div class="zk-set-cat" data-cat="${g.key}">${zkIconSvg(g.key)}${tp('cat.' + g.key, g.label)}</div>`).join('')}
          
          <div class="zk-ui-dock" title="${t('panel.autoSaveTip')}">
            <span class="zk-ui-savedot" aria-hidden="true"></span>
            <span class="zk-set-stats" id="zk-set-stats" hidden></span>
            <div class="zk-ui-tile zk-ui-tile-lang" title="${t('panel.langTip')}">
              <div class="zk-ui-pill zk-ui-lang${uiLang() === 'zh-TW' ? ' alt' : ''}" role="group" aria-label="${tp('ui.lang', '语言')}">
                <i class="zk-ui-thumb"></i>
                ${zkGlyphSvg()}
                <button type="button" class="zk-ui-opt${uiLang() === 'zh-CN' ? ' on' : ''}" data-lang="zh-CN" aria-label="简体中文">简</button>
                <button type="button" class="zk-ui-opt${uiLang() === 'zh-TW' ? ' on' : ''}" data-lang="zh-TW" aria-label="繁體中文">繁</button>
              </div>
            </div>
            <div class="zk-ui-tile" title="${tp('ui.themeTip', '切换控制面板的白天 / 夜间配色')}">
              <button type="button" class="zk-ui-pill zk-ui-theme${uiTheme() === 'dark' ? ' alt' : ''}" role="switch" aria-checked="${uiTheme() === 'dark' ? 'true' : 'false'}" aria-label="${tp('ui.theme', '明暗')}" title="${tp('ui.themeTip', '切换控制面板的白天 / 夜间配色')}">
                <span class="zk-ui-tico l" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2M12 19.4v2M2.6 12h2M19.4 12h2M5.4 5.4l1.4 1.4M17.2 17.2l1.4 1.4M18.6 5.4l-1.4 1.4M6.8 17.2l-1.4 1.4"/></svg></span>
                <span class="zk-ui-tico r" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></svg></span>
                <i class="zk-ui-thumb">${zkThemeIconSvg()}</i>
              </button>
            </div>
          </div>
        </div>
        <div id="zk-set-settings-main">
          <div id="zk-set-settings-header">
            <h2>${t('panel.search')}</h2>
            <div class="zk-set-search"><svg class="zk-set-search-ico" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="zk-set-search" type="text" placeholder="${t('panel.searchPh')}" aria-label="${t('panel.search')}"><button id="zk-set-search-clear" type="button" title="${t('panel.clear')}" aria-label="${t('panel.clearAria')}">&times;</button></div>
            <button id="zk-set-settings-close" type="button" title="${t('panel.closeTip')}" aria-label="${t('panel.closeTip')}">&times;</button>
          </div>
          <div id="zk-set-settings-body">${sectionsHtml}</div>
          <button type="button" id="zk-set-to-top" class="zk-set-to-top" title="${t('panel.toTop')}" aria-label="${t('panel.toTop')}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg></button>
        </div>
      </div>
      
      <div class="zk-ask" id="zk-ask-theme" hidden role="dialog" aria-modal="true" aria-labelledby="zk-ask-title">
        <div class="zk-ask-card">
          <div class="zk-ask-h"><span class="zk-ask-ico"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5h.01"/></svg></span><span id="zk-ask-title">${tp('ui.followTitle', '划词搜索条要跟着变吗？')}</span></div>
          <p class="zk-ask-p" id="zk-ask-desc">${tp('ui.followDesc', '控制面板已切换配色。划词工具条和翻译面板目前保持原样，可以让它跟着一起变。')}</p>
          <label class="zk-ask-chk"><input type="checkbox" id="zk-ask-never"> ${tp('ui.followNever', '不再提示（以后自动跟随控制面板）')}</label>
          <div class="zk-ask-acts">
            <button type="button" class="zk-ask-btn" data-act="no">${tp('ui.followNo', '保持原样')}</button>
            <button type="button" class="zk-ask-btn pri" data-act="yes">${tp('ui.followYes', '一起跟随')}</button>
          </div>
        </div>
      </div>
    `;
    try {
      const _glass = document.createElement('style');
      _glass.id = 'zk-glass-skin';
      _glass.textContent = PANEL_GLASS_CSS + ZK_ICON_CSS;
      sr.appendChild(_glass);
    } catch (e) {}
    document.body.appendChild(box);

    (function relocateDock() {
      const dock = sr.querySelector('.zk-ui-dock');
      const sidebar = sr.querySelector('#zk-set-settings-sidebar');
      const header = sr.querySelector('#zk-set-settings-header');
      const closeBtn = sr.querySelector('#zk-set-settings-close');
      if (!dock || !sidebar || !header) return;
      const mq = window.matchMedia('(max-width:640px)');
      function place() {
        if (!box.isConnected) { try { mq.removeEventListener('change', place); } catch (e) {} return; }
        if (mq.matches) { if (dock.parentElement !== header) header.insertBefore(dock, closeBtn); }
        else if (dock.parentElement !== sidebar) sidebar.appendChild(dock);
      }
      place();
      try { mq.addEventListener('change', place); } catch (e) {}
    })();

    (function wireUiDock() {
      const boxEl = sr.querySelector('#zk-set-settings-box');
      const langPill = sr.querySelector('.zk-ui-lang');
      const themeBtn = sr.querySelector('.zk-ui-theme');
      const ask = sr.querySelector('#zk-ask-theme');
      const askDesc = sr.querySelector('#zk-ask-desc');
      const askNever = sr.querySelector('#zk-ask-never');

      if (langPill) {
        const langOrig = new WeakMap();
        const langOrigAttr = new WeakMap();
        function retranslate(root, toTW) {
          if (!root) return;
          const SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, SVG: 1, INPUT: 1, TEXTAREA: 1 };
          const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
          const nodes = []; let nd;
          while ((nd = w.nextNode())) nodes.push(nd);
          for (const node of nodes) {
            const p = node.parentElement;
            if (!p || SKIP[p.tagName]) continue;
            if (p.closest && p.closest(NC_S2T_SKIP_SEL)) continue;
            const v = node.nodeValue;
            if (!v || !v.trim()) continue;
            if (toTW) {
              if (!langOrig.has(node)) langOrig.set(node, v);
              const c = s2t(v);
              if (c !== v) node.nodeValue = c;
            } else if (langOrig.has(node)) {
              node.nodeValue = langOrig.get(node);
              langOrig.delete(node);
            } else {
              const c = t2s(v);
              if (c !== v) node.nodeValue = c;
            }
          }
          root.querySelectorAll('[placeholder],[title],[aria-label]').forEach(function (el) {
            if (el.closest && el.closest(NC_S2T_SKIP_SEL)) return;
            let store = langOrigAttr.get(el);
            if (!store) { store = {}; langOrigAttr.set(el, store); }
            ['placeholder', 'title', 'aria-label'].forEach(function (a) {
              const v = el.getAttribute(a);
              if (!v || !v.trim()) return;
              if (toTW) {
                if (!(a in store)) store[a] = v;
                const c = s2t(v);
                if (c !== v) el.setAttribute(a, c);
              } else if (a in store) {
                el.setAttribute(a, store[a]);
              } else {
                const c = t2s(v);
                if (c !== v) el.setAttribute(a, c);
              }
            });
          });
        }

        function toggleLang() {
          const v = uiLang() === 'zh-TW' ? 'zh-CN' : 'zh-TW';
          const toTW = v === 'zh-TW';
          autoSave('uiLang', v, true);
          retranslate(sr, toTW);
          langPill.classList.toggle('alt', toTW);
          langPill.querySelectorAll('.zk-ui-opt[data-lang]').forEach(function (b) {
            b.classList.toggle('on', b.getAttribute('data-lang') === v);
          });
          try { toast(t('toast.langSwitched')); } catch (err) {}
        }
        langPill.addEventListener('click', function (e) {
          e.preventDefault(); e.stopPropagation();
          toggleLang();
        });

        langPill.querySelectorAll('.zk-ui-opt[data-lang]').forEach(function (btn) {
          btn.addEventListener('click', function (e) {
            e.preventDefault(); e.stopPropagation();
            toggleLang();
          });
        });
      }

      function applySelBarTheme(mode) {
        try {
          const c = getConfig();
          if (!c.selSearchTheme || typeof c.selSearchTheme !== 'object') c.selSearchTheme = {};
          c.selSearchTheme.mode = mode === 'dark' ? 'dark' : 'light';
          setConfig(c);
          try { flushConfig(); } catch (e) {}
          if (typeof ncSelThemeApply === 'function') ncSelThemeApply();

          try { if (_refreshSelLookUI) _refreshSelLookUI(); } catch (e) {}
        } catch (e) {}
      }

      function selBarCur() {
        try {
          const t = getConfig().selSearchTheme || {};
          const m = t.mode || 'dark';
          if (m === 'auto') return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
          if (m === 'time') return ncThemeByTime();
          return m === 'light' ? 'light' : 'dark';
        } catch (e) { return 'dark'; }
      }
      function hideAsk() { if (ask) ask.hidden = true; }
      function askVisible() { return !!ask && !ask.hidden; }

      function askFollow(next) {
        if (!ask) return;
        if (askDesc) {
          const cur = selBarCur();
          const curTxt = cur === 'dark' ? '深色' : '浅色';
          const nextTxt = next === 'dark' ? '深色' : '浅色';
          askDesc.textContent = (next === 'dark'
            ? tp('ui.followDescDark', '控制面板已切换到「夜间」。')
            : tp('ui.followDescLight', '控制面板已切换到「白天」。'))
            + '划词工具条和翻译面板当前是' + curTxt + '，要一起变成' + nextTxt + '吗？';
        }
        if (askNever) askNever.checked = false;
        ask.hidden = false;
        const yes = ask.querySelector('[data-act="yes"]');
        try { if (yes) yes.focus(); } catch (e) {}
      }
      if (ask) {
        ask.addEventListener('click', function (e) {
          if (e.target === ask) { hideAsk(); return; }
          const act = e.target && e.target.closest ? e.target.closest('[data-act]') : null;
          if (!act) return;
          if (askNever && askNever.checked) autoSave('uiThemeAskOff', true, true);
          if (act.getAttribute('data-act') === 'yes') applySelBarTheme(uiTheme());
          hideAsk();
        });
        ask.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); hideAsk(); } });
      }

      function syncThemeUi() {
        const dark = uiTheme() === 'dark';
        const mode = uiThemeMode();
        if (themeBtn) {
          themeBtn.classList.toggle('alt', dark);
          themeBtn.setAttribute('aria-checked', dark ? 'true' : 'false');

          const label = mode === 'auto' ? tp('ui.themeAuto', '跟随系统') : dark ? tp('ui.themeDark', '夜间') : tp('ui.themeLight', '白天');
          themeBtn.title = tp('ui.themeTip', '切换控制面板配色') + t('ui.themeNow', { v: label });
        }

        box.classList.toggle('zk-nc-dark', dark);
        ncSyncUiDarkClass();
        if (boxEl) boxEl.classList.toggle('zk-nc-dark', dark);
      }

      try { _ncPanelThemeSync = syncThemeUi; } catch (e) {}
      if (!_ncThemeMediaBound) {
        _ncThemeMediaBound = true;
        try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () { try { if (uiThemeMode() === 'auto' && typeof _ncPanelThemeSync === 'function') _ncPanelThemeSync(); } catch (e) {} }); } catch (e) {}
      }
      if (themeBtn) {
        themeBtn.addEventListener('click', function (e) {
          e.preventDefault(); e.stopPropagation();

          const next = uiTheme() === 'dark' ? 'light' : 'dark';
          autoSave('uiTheme', next, true);
          syncThemeUi();
          const resolved = uiTheme();

          if (boxEl) {
            boxEl.classList.remove('zk-nc-switching');
            void boxEl.offsetWidth;
            boxEl.classList.add('zk-nc-switching');
            setTimeout(function () { try { boxEl.classList.remove('zk-nc-switching'); } catch (err) {} }, 560);
          }

          if (selBarCur() === resolved) { if (askVisible()) hideAsk(); return; }
          if (getScriptCfg().uiThemeAskOff) { applySelBarTheme(resolved); return; }
          if (askVisible()) hideAsk();
          askFollow(resolved);
        });
      }
      syncThemeUi();
    })();

    sr.querySelectorAll('.zkss-root').forEach(root => {
      if (root.dataset.zkss === 'selsearch') buildSelSearchUI(root);
      else if (root.dataset.zkss === 'cloud') buildCloudSyncUI(root);
      else if (root.dataset.zkss === 'videodl') buildVideoDlUI(root);
      else if (root.dataset.zkss === 'about') buildAboutUI(root);
    });

    (function wrapGroupBodies(root) {
      root.querySelectorAll('.zk-set-group').forEach(g => {
        const title = g.querySelector(':scope > .zk-set-group-title');
        if (!title) return;
        const body = document.createElement('div'); body.className = 'zk-set-group-body';
        const inner = document.createElement('div'); inner.className = 'zk-set-group-inner';
        g.querySelectorAll(':scope > *:not(.zk-set-group-title)').forEach(el => inner.appendChild(el));
        body.appendChild(inner); g.appendChild(body);
        const chev = document.createElement('span'); chev.className = 'zk-set-chevron';
        chev.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
        title.insertBefore(chev, title.firstChild);
        title.addEventListener('click', e => {
          if (e.target.closest('.zk-set-group-toggle')) return;
          g.classList.toggle('collapsed');
        });
      });
    })(sr);

    function ncRgbToHex(rgb) {
      const matchArr = String(rgb).match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      if (!matchArr) return '#c8e8cf';
      return '#' + [matchArr[1], matchArr[2], matchArr[3]].map(x => parseInt(x).toString(16).padStart(2, '0')).join('');
    }
    function ncHexToRgba(hex, alpha) {
      const hexBody = hex.replace('#', '');
      return `rgba(${parseInt(hexBody.substring(0, 2), 16)},${parseInt(hexBody.substring(2, 4), 16)},${parseInt(hexBody.substring(4, 6), 16)},${alpha})`;
    }

    sr.querySelectorAll('.zk-set-row .zk-set-switch input[type="checkbox"]').forEach(cb => {
      cb.addEventListener('change', function() {
        const row = this.closest('.zk-set-row');
        const key = row.getAttribute('data-key');
        if (key) {
          if (PROXY_SWITCH[key]) saveProxy(PROXY_SWITCH[key], this.checked);
          else autoSave(key, this.checked, true);
          if (key === 'baidueye') {
            const colorRow = sr.querySelector('[data-key="baidueyecolor"]');
            if (colorRow) colorRow.style.opacity = this.checked ? '1' : '0.4';

            try { applyEyeCare(); } catch (e) {}
          }
          if (key === 'baiduhot') {
            updateBaiduHotClass();
          }

          if (key === 'adBadge') {
            try { ncUpdateAdBadge(); } catch (e) {}
            if (this.checked && getConfig().baidu.adStats === false) {
              toast('已开启角标，但「广告拦截统计」当前关闭，数字不会增长；建议同时开启上一项', 'warn');
            } else if (this.checked) {
              toast('已开启：右下角将显示拦截计数');
            } else {
              toast('已关闭右下角拦截计数角标');
            }
          }
          if (['baiducss','googlecss','bingcss','yandexcss','so360css'].includes(key)) {
            toast('搜索美化设置已保存，刷新页面后生效');
          }

          if (key === 'videoSpeedFloat') {
            try { ncSetVideoFloat(this.checked); } catch (e) {}
            toast(this.checked ? '已开启：页面角落会出现可拖动的倍速悬浮球（关闭本面板即可看到；本页无视频时它半透明待机）' : '已关闭视频倍速悬浮球');
          }

          if (key === 'baidueyeSunAuto' || key === 'baidueyeFade') {
            try { applyEyeCare(); } catch (e) {}
          }
          if (key === 'biliDanmaku') {
            try { if (this.checked) ncApplyBiliDanmakuFilter(document); else ncRestoreBiliDanmaku(document); } catch (e) {}
          }
          if (key === 'zhihuLowQuality') {
            try { if (this.checked) ncApplyZhihuLowQuality(); else ncRestoreZhihuLowQuality(); } catch (e) {}
          }
          if (key === 'weiboTimeline') {
            try { if (this.checked) { if (inHost('weibo.cn')) ncApplyWeiboMobileTimeline(); else ncApplyWeiboTimeline(); } else ncRestoreWeiboTimeline(); } catch (e) {}
          }
          if (key === 'videoPip' || key === 'videoShot') {
            try { ncSetVideoEnhance(!!(getScriptCfg().videoPip || getScriptCfg().videoShot)); } catch (e) {}
          }
          if (key === 'videoLoop') {
            try { ncApplyVideoLoop(); } catch (e) {}
          }
          if (key === 'videoVolMemory') {
            try { ncInitVideoEnhanceRuntime(); } catch (e) {}
          }

          try { const _rs = sr.querySelector('.zk-rec-row[data-key="' + key + '"] input[type="checkbox"]'); if (_rs) _rs.checked = this.checked; } catch (e) {}

        }
      });
    });

    (function bindRecRail() {
      const rail = sr.querySelector('.zk-rec-rail');
      if (!rail) return;
      function jumpToSetting(key) {
        const row = sr.querySelector('.zk-set-row[data-key="' + key + '"]');
        if (!row) return;
        const sec = row.closest('.zk-set-section');
        if (sec && !sec.classList.contains('active')) {
          const cat = sr.querySelector('.zk-set-cat[data-cat="' + sec.getAttribute('data-section') + '"]');
          if (cat) cat.click();
        }
        try {
          let reduced = false;
          try { reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
          if (typeof row.scrollIntoView === 'function') row.scrollIntoView({ block: 'center', behavior: reduced ? 'auto' : 'smooth' });
        } catch (e) {}
        row.classList.remove('zk-rec-flash'); void row.offsetWidth; row.classList.add('zk-rec-flash');
        setTimeout(() => { try { row.classList.remove('zk-rec-flash'); } catch (e) {} }, 3200);
      }
      rail.addEventListener('click', e => {
        if (e.target.closest('.zk-rec-switch')) return;
        const row = e.target.closest('.zk-rec-row');
        if (row) jumpToSetting(row.getAttribute('data-key'));
      });
      rail.addEventListener('keydown', e => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        const row = e.target.closest('.zk-rec-row');
        if (!row || e.target.closest('.zk-rec-switch')) return;
        e.preventDefault();
        jumpToSetting(row.getAttribute('data-key'));
      });
      rail.querySelectorAll('.zk-rec-switch input[type="checkbox"]').forEach(cb => {
        cb.addEventListener('change', function () {
          const row = this.closest('.zk-rec-row');
          const key = row && row.getAttribute('data-key');
          if (!key) return;
          const mainCb = sr.querySelector('.zk-set-row[data-key="' + key + '"] input[type="checkbox"]');
          if (mainCb) { mainCb.checked = this.checked; mainCb.dispatchEvent(new window.Event('change', { bubbles: true })); }
          else autoSave(key, this.checked, true);
        });
      });
    })();

    sr.querySelectorAll('.zk-set-preset-btn').forEach(btn => {
      btn.addEventListener('click', function() {
        const key = this.getAttribute('data-preset');
        const ph = PRESET_HINTS[key];
        if (!ph) { toast('本脚本不内置任何第三方接口。请在上方粘贴你信任的接口地址；留空则对应引擎跳过。'); return; }

        const isDoc = !!ph.url && /github\.com\/.+README\.md/i.test(ph.url);
        const msg = ph.url
          ? (isDoc ? '已在新标签页打开说明文档（含可选服务与填写示例）：' : '已在新标签页打开官网：') + ph.url + '。' + (ph.disclaimer || '')
          : ((ph.toast || '') + ' ' + (ph.disclaimer || ''));
        toast(msg, 'ok');
      });
    });

    sr.querySelectorAll('.zk-set-select,.zk-set-text').forEach(el => {
      const ev = el.tagName === 'SELECT' ? 'change' : 'input';
      el.addEventListener(ev, function() {
        const key = this.getAttribute('data-key');
        if (key) {
          autoSave(key, this.value, true);

          if (key === 'uiLang') {
            try { toast(t('toast.langSwitched')); } catch (e) {}

            setTimeout(() => { try { openSettings(true); } catch (e) {} }, 320);
            return;
          }

          if (key === 'baidueyestrength') {
            try { applyEyeCare(); } catch (e) {}
            toast('已立即应用护眼强度');
          }

          if (key === 'baidueyeLat' || key === 'baidueyeLon') {
            try { applyEyeCare(); } catch (e) {}
          }

          if (key === 'biliDanmakuKeywords') {
            try { if (getScriptCfg().biliDanmaku) { ncRestoreBiliDanmaku(document); ncApplyBiliDanmakuFilter(document); } } catch (e) {}
          }
          if (key === 'zhihuLQMinLen' || key === 'zhihuLQMinUpvotes' || key === 'zhihuLQWhitelist') {
            try { if (getScriptCfg().zhihuLowQuality) { ncRestoreZhihuLowQuality(); ncApplyZhihuLowQuality(); } } catch (e) {}
          }

          if (key === 'siteScopeMode') {
            const v = this.value, hit = ncSiteScopeHit();
            if (v === 'all') toast('已改为「全部站点」：所有站点都会运行脚本（刷新页面后确认）');
            else if (v === 'except') {
              toast(hit
                ? ('注意：当前站点命中名单条目「' + hit + '」，刷新后脚本将在本站暂停（油猴菜单「🔍 本页为什么没净化？」可一键解封）')
                : '已改为「名单内不生效」：名单内站点将在刷新后暂停', hit ? 'err' : 'ok');
            } else {
              if (hit || inKnownDomain()) toast('已改为「仅名单内生效」：本站已放行（在名单内或属内置已知站点）');
              else toast('注意：当前站点不在名单内，也不是内置已知站点，刷新后脚本将在本站暂停（油猴菜单「🔍 本页为什么没净化？」可一键解封）', 'err');
            }
          }
          if (['baiducss','googlecss','bingcss','captchaEngine','captchaTrigger','captchaPreciseId','captchaYunmaToken','captchaYunmaDev'].includes(key)) {
            toast('设置已保存，刷新页面后生效');
          }
        }
      });
    });

    try {
      let _panelFlushTimer = null;
      const _panelFlush = function () {
        if (_panelFlushTimer) return;
        _panelFlushTimer = setTimeout(function () {
          _panelFlushTimer = null;
          try { flushConfig(); } catch (e) {}
        }, 300);
      };
      sr.addEventListener('input', _panelFlush, true);
      sr.addEventListener('change', _panelFlush, true);
    } catch (e) {}

    sr.querySelectorAll('.zk-set-range').forEach(function (box) {
      var key = box.getAttribute('data-key'); if (!key) return;
      var input = box.querySelector('input[type=range]');
      var valEl = box.querySelector('.zk-set-range-val');
      if (!input) return;
      input.addEventListener('input', function () {
        var s = ncVideoSpeedToSpeed(this.value);
        if (valEl) valEl.textContent = ncVideoSpeedLabel(s);
        ncApplyVideoSpeed(s);
      });
      input.addEventListener('change', function () {
        var s = ncVideoSpeedToSpeed(this.value);
        autoSave(key, String(Math.round(s * 100) / 100), true);
      });

      var resetBtn = box.querySelector('.zk-set-range-reset');
      if (resetBtn) resetBtn.addEventListener('click', function () {
        var s = key === 'videoSpeed' ? 1 : parseFloat(input.min) || 0;
        input.value = key === 'videoSpeed' ? ncVideoSpeedToSlider(s) : s;
        if (valEl) valEl.textContent = key === 'videoSpeed' ? ncVideoSpeedLabel(s) : String(s);
        ncApplyVideoSpeed(s);
        autoSave(key, String(Math.round(s * 100) / 100), true);
      });
    });

    sr.querySelectorAll('.zk-set-color input[type="color"]').forEach(el => {
      el.addEventListener('input', function() {
        const row = this.closest('.zk-set-row');
        const key = row ? row.getAttribute('data-key') : '';
        if (!key) return;
        const rgba = ncHexToRgba(this.value, '1');
        autoSave(key, rgba);
        const span = this.closest('.zk-set-color').querySelector('span');
        if (span) span.textContent = rgba;

        if (key === 'baidueyecolor') {
          try { applyEyeCare(); } catch (e) {}
        }
      });

      el.addEventListener('change', function () { try { flushConfig(); } catch (e) {} });
    });

    sr.querySelectorAll('.zk-set-site-ov').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = this.getAttribute('data-key'); if (!key) return;
        var host = String(HOST || (location && location.hostname) || '').toLowerCase();
        if (!host) { toast('无法识别当前站点，无法设置「仅本站」', 'warn'); return; }
        var sc = getScriptCfg(); ncMigrateSiteOverrides(sc);
        var ov = sc.siteOverrides[key] || (sc.siteOverrides[key] = { skip: [], force: [] });
        ov.skip = Array.isArray(ov.skip) ? ov.skip : []; ov.force = Array.isArray(ov.force) ? ov.force : [];
        var globalOn = !!sc[key];
        var i = ov.skip.indexOf(host), j = ov.force.indexOf(host);
        if (i >= 0) { ov.skip.splice(i, 1); ov.force.push(host); }
        else if (j >= 0) { ov.force.splice(j, 1); }
        else if (globalOn) { ov.skip.push(host); } else { ov.force.push(host); }
        setConfig(getConfig());
        try { openSettings(true); } catch (e) {}
        try { if (key === 'darkMode') applyDarkMode(); if (key === 'baidueye') applyEyeCare(); } catch (e) {}
        toast('已更新「' + (tp('item.t.' + key, key) || key) + '」在本站的覆盖', 'ok');
      });
    });

    sr.querySelectorAll('.zk-set-preset-chip').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const rgb = this.getAttribute('data-rgb');
        const wrap = this.closest('.zk-set-color-wrap');
        const row = this.closest('.zk-set-row');
        const key = row ? row.getAttribute('data-key') : '';
        if (!key || !rgb) return;
        const rgba = 'rgba(' + rgb + ',1)';
        baidu[key] = rgba;
        setConfig(cfg);
        const span = wrap ? wrap.querySelector('.zk-set-color span') : null;
        if (span) span.textContent = rgba;
        const input = wrap ? wrap.querySelector('.zk-set-color input') : null;
        if (input) input.value = ncRgbToHex(rgba);
        if (wrap) wrap.querySelectorAll('.zk-set-preset-chip').forEach(function (c) { c.classList.remove('active'); });
        this.classList.add('active');
        try { applyEyeCare(); } catch (e) {}
      });
    });

    sr.querySelectorAll('.zk-set-group-toggle').forEach(btn => {
      btn.addEventListener('click', function() {
        const group = this.closest('.zk-set-group');
        const cbs = group.querySelectorAll('.zk-set-switch input[type="checkbox"]');
        const allOn = Array.from(cbs).every(cb => cb.checked);
        const newState = !allOn;
        cbs.forEach(cb => { cb.checked = newState; cb.dispatchEvent(new Event('change', { bubbles: true })); });
        this.textContent = newState ? '全部关闭' : '全部开启';
        toast((newState ? '已开启' : '已关闭') + '「' + group.getAttribute('data-group') + '」全部选项');
      });

      const group = btn.closest('.zk-set-group');
      const cbs = group.querySelectorAll('.zk-set-switch input[type="checkbox"]');
      btn.textContent = Array.from(cbs).every(cb => cb.checked) ? '全部关闭' : '全部开启';
    });

    const eyeSwitch = sr.querySelector('[data-key="baidueye"] input');
    if (eyeSwitch && !eyeSwitch.checked) {
      const colorRow = sr.querySelector('[data-key="baidueyecolor"]');
      if (colorRow) colorRow.style.opacity = '0.4';
    }

    function buildCloudSyncUI(root) {
      const cfg = getConfig();
      const cs = cfg.cloudSync || { enabled: false, type: 'webdav', server: '', username: '', password: '', path: NC_CFG_PATH, protect: false, gistToken: '', gistDescription: 'NetClean config backup', oauthToken: '', oauthFolder: '/netclean-backups', lastSync: 0 };
      function persist() { setConfig(getConfig()); }
      function fmtTime(ts) {
        if (!ts) return '未同步';
        try { return new Date(ts).toLocaleString('zh-CN', { hour12: false }); } catch(e) { return '未知'; }
      }

      function fmtSyncStatus() {
        if (cs.lastSyncOk === false && cs.lastSyncError) {
          const t0 = cs.lastSync ? '（' + fmtTime(cs.lastSync) + '）' : '';
          return { text: '上次同步：失败' + t0 + ' ' + String(cs.lastSyncError).slice(0, 60), color: '#ff5252' };
        }
        return { text: '上次同步：' + fmtTime(cs.lastSync), color: '#888' };
      }
      function setStatus(msg, type) {
        const el = root.querySelector('.zkcs-status');
        if (el) { el.textContent = msg; el.style.color = type === 'err' ? '#ff5252' : (type === 'ok' ? '#52c41a' : '#888'); }
      }

      function refreshStatus() {
        const el = root.querySelector('.zkcs-status');
        if (!el) return;
        const st = fmtSyncStatus();
        el.textContent = st.text;
        el.style.color = st.color;
      }
      const provider = getCloudProvider(cs.type);
      const typeOptions = Object.keys(CLOUD_PROVIDERS).map(k => '<option value="' + k + '" ' + (cs.type === k ? 'selected' : '') + '>' + escHtml(CLOUD_PROVIDERS[k].label) + '</option>').join('');
      let fieldsHtml = '';
      for (const f of provider.fields) {
        const val = cs[f.key];
        if (f.type === 'switch') {
          fieldsHtml += '<div class="zkcs-field zkcs-inline"><label>' + escHtml(f.label) + '</label><div class="zkss-sw ' + (val ? 'on' : '') + '" data-cskey="' + f.key + '"><i></i></div><span class="zkcs-tip">' + escHtml(f.help || '') + '</span></div>';
        } else {
          const inputType = f.type === 'password' ? 'password' : 'text';
          fieldsHtml += '<div class="zkcs-field"><label>' + escHtml(f.label) + '</label><input type="' + inputType + '" class="zkcs-inp" data-cskey="' + f.key + '" value="' + escAttr(val || '') + '" placeholder="' + escAttr(f.placeholder || '') + '"><div class="zkcs-tip">' + escHtml(f.help || '') + '</div></div>';
        }
      }

      const isOAuth = ['dropbox','onedrive','gdrive','yandex'].indexOf(cs.type) >= 0;
      const oauthNotice = isOAuth
        ? '<div class="zkcs-notice">该方式需要你先获取访问令牌：在对应云盘的开发者后台创建应用 → 完成授权 → 把回调网址里的 <code>access_token=...</code>（或后台生成的令牌）粘贴到上方。</div>'
        : '';
      root.innerHTML = ''
        + '<div class="zk-set-group">'
        +   '<div class="zk-set-group-title"><svg class="zk-set-gicon" viewBox="0 0 24 24"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg> 云端配置同步 <span class="zk-set-help" data-help="cloudSync" title="' + t('panel.helpTip') + '">?</span></div>'
        +   '<div class="zk-set-row-desc zkcs-note">选择一个云端存储方式后填写对应凭证。开启自动同步后，配置变更会自动上传到云端，启动时按「本地修改时间」自动拉取（本地较新则保留本地）。<b>WebDAV（推荐国内）</b>：坚果云 / Nextcloud 直接可用；<b>GitHub Gist</b>：只需一个 GitHub 访问令牌；<b>Dropbox / OneDrive / Google Drive / Yandex</b>：需要自行获取访问令牌。</div>'
        +   '<div class="zkcs-field"><label>云备份方式</label><select class="zkcs-type">' + typeOptions + '</select></div>'
        +   oauthNotice
        +   fieldsHtml
        +   '<div class="zkcs-field zkcs-inline"><label>自动同步</label><div class="zkss-sw ' + (cs.enabled ? 'on' : '') + '" id="zkcs-enabled"><i></i></div><span class="zkcs-tip">配置变更后自动上传，启动时自动下载</span></div>'
        +   '<div class="zkcs-actions"><button class="zkss-btn zkcs-test">🔌 测试连接</button><button class="zkss-btn zkcs-up">⬆ 上传到云端</button><button class="zkss-btn zkcs-down">⬇ 从云端下载</button></div>'
        +   '<div class="zkcs-actions"><button class="zkss-btn zkcs-backup-now" title="将当前配置另存为一份带时间戳的云备份文件">💾 备份当前配置</button><button class="zkss-btn zkcs-backup-mgr" title="查看云端已备份的文件，支持导入/删除/下载到磁盘">📋 管理云备份</button></div>'
        +   '<div class="zkcs-status" style="color:' + fmtSyncStatus().color + '">' + escHtml(fmtSyncStatus().text) + '</div>'
        + '</div>'
        + '<div class="zk-set-group">'
        +   '<div class="zk-set-group-title"><svg class="zk-set-gicon" viewBox="0 0 24 24"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg> 本地配置管理</div>'
        +   '<div class="zk-set-row-desc">导入 / 导出配置文件、暂停全部净化，或恢复默认设置与菜单顺序。导入与重置会覆盖当前配置，已加二次确认。</div>'
        +   '<div class="zkcs-actions">'
        +     '<button class="zkss-btn zkcs-pause" title="临时暂停 / 恢复全部净化（刷新页面后生效）">⏸️ 暂停全部</button>'
        +     '<button class="zkss-btn zkcs-import" title="从本地 JSON 文件导入配置（将覆盖当前配置，需确认）">📥 导入</button>'
        +     '<button class="zkss-btn zkcs-export" title="把当前配置导出为 JSON 文件以便备份">📤 导出</button><span class="zk-set-help" data-help="configExport" title="' + t('panel.helpTip') + '">?</span>'
        +     '<button class="zkss-btn zkcs-history" title="查看最近 ' + CONFIG_HISTORY_MAX + ' 次配置改动并回滚到其中任意一版">🕘 配置历史</button>'
        +     '<button class="zkss-btn zkcs-resetorder" title="仅恢复左侧菜单分类的默认顺序，不影响其他设置">↕ 恢复菜单顺序</button>'
        +     '<button class="zkss-btn zkcs-reset danger" title="恢复全部默认设置（自定义列表 / 白名单也会被清空；操作后可在「配置历史」中回滚）">🔄 重置</button>'
        +   '</div>'
        + '</div>';

      function readForm() {

        const typeSel = root.querySelector('.zkcs-type');
        if (typeSel) cs.type = typeSel.value || 'webdav';

        root.querySelectorAll('.zkcs-inp[data-cskey]').forEach(inp => {
          const key = inp.getAttribute('data-cskey');
          let v = inp.value;
          if (key === 'path') { v = v.trim() || NC_CFG_PATH; if (!v.startsWith('/')) v = '/' + v; }
          cs[key] = v;
        });

        root.querySelectorAll('.zkss-sw[data-cskey]').forEach(sw => {
          cs[sw.getAttribute('data-cskey')] = sw.classList.contains('on');
        });
        cfg.cloudSync = cs;
        persist();
      }
      root.querySelectorAll('.zkcs-inp[data-cskey]').forEach(inp => { inp.onchange = readForm; });
      root.querySelectorAll('.zkss-sw[data-cskey]').forEach(sw => {
        sw.onclick = function() {
          const on = !this.classList.contains('on');
          this.classList.toggle('on', on);
          cs[this.getAttribute('data-cskey')] = on;
          persist();
        };
      });
      root.querySelector('.zkcs-type').onchange = function() {
        cs.type = this.value;
        persist();
        buildCloudSyncUI(root);
      };
      root.querySelector('#zkcs-enabled').onclick = function() {
        cs.enabled = !cs.enabled;
        this.classList.toggle('on', cs.enabled);
        persist();
        setStatus(cs.enabled ? '已开启自动同步' : '已关闭自动同步', 'ok');
      };

      root.querySelectorAll('.zk-set-help').forEach(function (icon) {
        icon.addEventListener('click', function (e) { e.stopPropagation(); openHelp(this.getAttribute('data-help')); });
      });

      function ncAsyncBtn(btn, busyText, fn) {
        if (!btn) return;
        btn.onclick = async () => {
          if (btn.disabled) return;
          const orig = btn.textContent;
          btn.disabled = true;
          btn.textContent = busyText;
          try {
            await fn();
          } catch (e) {
            setStatus('操作失败：' + ((e && e.message) || e || '未知错误'), 'err');
            try { console.error('[NetClean] 云同步按钮异常:', e && e.stack || e); } catch (x) {}
          } finally {
            btn.disabled = false;
            btn.textContent = orig;
          }
        };
      }
      ncAsyncBtn(root.querySelector('.zkcs-up'), '上传中…', async () => {
        readForm();
        setStatus('正在上传…');
        const r = await cloudSyncUp(true);
        setStatus(r.msg, r.ok ? 'ok' : 'err');
        if (r.ok) setTimeout(refreshStatus, 1500);
      });
      ncAsyncBtn(root.querySelector('.zkcs-down'), '下载中…', async () => {
        if (!(await zkConfirm('从云端下载会覆盖当前本地配置，确定继续？', { title: t('sec.从云端下载'), okText: '确定下载' }))) return;
        readForm();
        setStatus('正在下载…');
        const r = await cloudSyncDown(true);
        setStatus(r.msg, r.ok ? 'ok' : 'err');
        if (r.ok) setTimeout(refreshStatus, 1500);
      });
      ncAsyncBtn(root.querySelector('.zkcs-test'), '测试中…', async () => {
        readForm();
        setStatus('正在测试连接…');
        const p = getCloudProvider(cs.type);
        const r = await p.test(getConfig());
        setStatus(r.msg, r.ok ? 'ok' : 'err');
      });

      const lBkNow = root.querySelector('.zkcs-backup-now');
      if (lBkNow) lBkNow.onclick = async () => {
        try {
          readForm();
          setStatus('正在备份…');
          const r = await cloudBackupCreate();
          setStatus(r.msg, r.ok ? 'ok' : 'err');
        } catch(e) { console.error('[cloudBackupCreate]', e); setStatus('备份出错：' + e.message, 'err'); }
      };
      const lBkMgr = root.querySelector('.zkcs-backup-mgr');
      if (lBkMgr) {

        let mgrBusy = false;
        lBkMgr.addEventListener('click', (e) => {
          e.preventDefault(); e.stopPropagation();
          if (mgrBusy) return;
          mgrBusy = true;
          setTimeout(() => { mgrBusy = false; }, 1200);
          try { readForm(); } catch (err) { console.error('[readForm]', err); }
          openCloudBackupManagerUi();
        });
      }
      const lPause = root.querySelector('.zkcs-pause'); if (lPause) lPause.onclick = () => { doPauseToggle(); };
      const lImp = root.querySelector('.zkcs-import'); if (lImp) lImp.onclick = () => { doImport(); };
      const lExp = root.querySelector('.zkcs-export'); if (lExp) lExp.onclick = () => { doExport(); };
      const lRo = root.querySelector('.zkcs-resetorder'); if (lRo) lRo.onclick = () => { doResetOrder(); };
      const lRst = root.querySelector('.zkcs-reset'); if (lRst) lRst.onclick = () => { doReset(); };
      const lHis = root.querySelector('.zkcs-history'); if (lHis) lHis.onclick = () => { openConfigHistory(); };
    }

    function buildVideoDlUI(root) {
      const cfg = getConfig();
      if (!cfg.videoDownload) cfg.videoDownload = JSON.parse(JSON.stringify(DEFAULT_CONFIG.videoDownload));
      const vd = cfg.videoDownload;
      if (!vd.sites || !vd.sites.length) vd.sites = JSON.parse(JSON.stringify(DEFAULT_CONFIG.videoDownload.sites));
      if (!vd.active) vd.active = DEFAULT_CONFIG.videoDownload.active;
      function persist() { setConfig(getConfig()); }

      const VD_STYLE =
        '.zkvd-list{display:flex;flex-direction:column;gap:10px;margin:6px 0 16px}'
        + '.zkvd-row{display:flex;align-items:center;gap:10px;background:#f6f8fb;border:1px solid #e6eaf0;border-left:3px solid transparent;border-radius:10px;padding:9px 12px;transition:background .15s,border-color .15s}'
        + '.zkvd-row.active{background:#eaf2ff;border-color:#1677ff}'
        + '.zkvd-radio{display:flex;align-items:center;gap:7px;cursor:pointer;flex-shrink:0;user-select:none}'
        + '.zkvd-radio input{position:absolute;opacity:0;width:0;height:0}'
        + '.zkvd-dot{width:16px;height:16px;border-radius:50%;border:2px solid #b9c2cf;background:#fff;box-sizing:border-box;transition:border-color .15s;position:relative}'
        + '.zkvd-radio input:checked + .zkvd-dot{border-color:#1677ff}'
        + '.zkvd-radio input:checked + .zkvd-dot::after{content:"";position:absolute;inset:3px;border-radius:50%;background:#1677ff}'
        + '.zkvd-radio input:focus-visible + .zkvd-dot{box-shadow:0 0 0 3px rgba(22,119,255,.25)}'
        + '.zkvd-fields{display:flex;flex-wrap:wrap;gap:8px;flex:1;min-width:0}'
        + '.zkvd-fields input{padding:6px 9px;border:1px solid #d6dce5;border-radius:6px;font-size:12px;outline:none;background:#fff}'
        + '.zkvd-fields .zkvd-name{flex:0 0 110px;min-width:80px}'
        + '.zkvd-fields .zkvd-tpl{flex:1;min-width:200px}'
        + '.zkvd-fields .zkvd-tag{flex:0 0 80px;min-width:60px}'
        + '.zkvd-fields input:focus{border-color:#1677ff}'
        + '.zkvd-del{flex-shrink:0;display:inline-flex;align-items:center;gap:4px;background:#fff;border:1px solid #ffc9c9;color:#ff4d4f;border-radius:6px;padding:5px 11px;font-size:12px;cursor:pointer;transition:background .15s}'
        + '.zkvd-del:hover{background:#fff1f0}'
        + '.zkvd-add{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding-top:10px;margin-top:2px;border-top:1px dashed #e6eaf0}'
        + '.zkvd-add input{padding:6px 9px;border:1px solid #d6dce5;border-radius:6px;font-size:12px;outline:none;background:#fff}'
        + '.zkvd-add-name{flex:0 0 130px;min-width:100px}'
        + '.zkvd-add-tpl{flex:1;min-width:200px}'
        + '.zkvd-add-btn{background:#1677ff;color:#fff;border:none;border-radius:6px;padding:6px 12px;font-size:12px;cursor:pointer;font-weight:500}'
        + '.zkvd-add-btn:hover{background:#0e63d6}'
        + '.zkvd-reset{background:#fff;color:#555;border:1px solid #d6dce5;border-radius:6px;padding:6px 12px;font-size:12px;cursor:pointer}'
        + '.zkvd-reset:hover{background:#f2f5f9}';

      function rowsHtml() {
        if (!vd.sites.length) return '<div class="zk-set-row-desc">还没有站点。手头没有合适的解析站？先点下方「查看可用清单」看文档，再把地址粘到「＋ 添加站点」里（模板保留 <code>{url}</code> 占位符）。</div>';
        return vd.sites.map(s => {
          const active = (s.key === vd.active);
          return '<div class="zkvd-row' + (active ? ' active' : '') + '" data-key="' + escAttr(s.key) + '">'
            + '<label class="zkvd-radio" title="设为点击下载时使用的站点"><input type="radio" name="zkvd-active" ' + (active ? 'checked' : '') + ' data-act="active"><span class="zkvd-dot"></span></label>'
            + '<div class="zkvd-fields">'
            +   '<input class="zkvd-name" value="' + escAttr(s.name) + '" placeholder="名称（如 Cobalt）">'
            +   '<input class="zkvd-tpl" value="' + escAttr(s.tpl || s.url || '') + '" placeholder="模板，含 {url} 占位符">'
            +   '<input class="zkvd-tag" value="' + escAttr(s.tag || '') + '" placeholder="高速/稳定/通用">'
            + '</div>'
            + '<button class="zkvd-del" data-act="del">🗑 删除</button>'
            + '</div>';
        }).join('');
      }
      function render() {
        root.innerHTML = '<style>' + VD_STYLE + '</style>'
          + '<div class="zk-set-group">'
          +   '<div class="zk-set-group-title"><svg class="zk-set-gicon" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/></svg> 视频下载站点</div>'
          +   '<div class="zk-set-row-desc zkvd-note">点击播放器上的「下载」按钮会<b>直接跳转到这里选中的站点</b>，并把当前视频链接拼入地址（模板里的 <code>{url}</code> 会被替换为编码后的视频链接）。跳转后脚本会自动把链接填入站点输入框并点击解析/下载，无需回原页面复制粘贴。<br>若某站点不支持地址栏预填，脚本仍会记住链接并在站点页面自动填入。可添加自定义站点，模板中保留 <code>{url}</code> 即可。</div>'
          +   '<div class="zkvd-list">' + rowsHtml() + '</div>'
          +   '<div class="zk-vd-docrow">'
          +     '<div class="zk-set-row-desc zkvd-note">本脚本<b>不内置任何第三方解析站</b>：用哪个由你自己决定（可自建，或用公开服务）。</div>'
          +     NC_DOC_BTN
          +   '</div>'
          +   '<div class="zkvd-add">'
          +     '<input class="zkvd-add-name" placeholder="新站点名称">'
          +     '<input class="zkvd-add-tpl" placeholder="模板 https://站点/?url={url}">'
          +     '<button class="zkvd-add-btn">＋ 添加站点</button>'
          +     '<button class="zkvd-reset">清空全部</button>'
          +   '</div>'
          + '</div>';
        bind();
      }
      function bind() {
        root.querySelectorAll('.zkvd-row').forEach(row => {
          const key = row.getAttribute('data-key');
          const s = vd.sites.find(x => x.key === key); if (!s) return;
          const nameI = row.querySelector('.zkvd-name');
          const tplI = row.querySelector('.zkvd-tpl');
          const tagI = row.querySelector('.zkvd-tag');
          const radio = row.querySelector('input[data-act="active"]');
          const del = row.querySelector('[data-act="del"]');
          const save = () => persist();
          nameI.oninput = () => { s.name = nameI.value; save(); };
          tplI.oninput = () => { s.tpl = tplI.value; save(); };
          tagI.oninput = () => { s.tag = tagI.value; save(); };
          radio.onchange = () => { if (radio.checked) { vd.active = key; persist(); render(); } };
          del.onclick = async () => {
            const nm = (s && s.name) || '该站点';
            if (!(await zkConfirm('确定删除「' + nm + '」？此操作不可撤销。', { title: '删除下载站点', okText: '确定删除', danger: true }))) return;
            vd.sites = vd.sites.filter(x => x.key !== key);
            if (vd.active === key && vd.sites[0]) vd.active = vd.sites[0].key;
            persist(); render();
            try { zkToast('已删除「' + nm + '」', { type: 'ok' }); } catch (e) {}
          };
        });
        root.querySelector('.zkvd-add-btn').onclick = async () => {
          const name = root.querySelector('.zkvd-add-name').value.trim();
          const tpl = root.querySelector('.zkvd-add-tpl').value.trim();
          if (!name || !tpl) { await zkAlert('请填写站点名称和模板', { title: t('sec.无法添加') }); return; }
          vd.sites.push({ key: 'custom_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7), name: name, tpl: tpl, tag: '自定义' });
          persist();
          root.querySelector('.zkvd-add-name').value = '';
          root.querySelector('.zkvd-add-tpl').value = '';
          render();
        };
        root.querySelector('.zkvd-reset').onclick = async () => {
          if (!vd.sites.length) { zkToast('站点列表已经是空的', { type: 'warn' }); return; }
          if (!(await zkConfirm('将清空全部下载站点（共 ' + vd.sites.length + ' 个），确定继续？', { title: '清空站点列表', okText: '确定清空', danger: true }))) return;
          vd.sites = [];
          vd.active = '';
          persist(); render();
        };
      }
      render();
    }

    function zkPieXY(cx, cy, r, deg) {
      const rad = (deg - 90) * Math.PI / 180;
      return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
    }

    function zkPieSVG(items, size, centerText) {
      const total = items.reduce(function (a, b) { return a + (b.value || 0); }, 0);
      if (!(total > 0)) return '';
      const cx = size / 2, cy = size / 2, r = size / 2 - 2, ri = r * 0.58;
      let acc = 0;
      const paths = items.map(function (it, i) {
        const v = it.value || 0;
        if (!(v > 0)) return '';
        const a0 = acc / total * 360;
        acc += v;
        let a1 = acc / total * 360;

        if (a1 - a0 >= 359.99) a1 = a0 + 359.99;
        const p0 = zkPieXY(cx, cy, r, a0), p1 = zkPieXY(cx, cy, r, a1);
        const q0 = zkPieXY(cx, cy, ri, a0), q1 = zkPieXY(cx, cy, ri, a1);
        const big = (a1 - a0) > 180 ? 1 : 0;
        const color = ZK_DASH_COLORS[i % ZK_DASH_COLORS.length];
        const d = 'M' + p0[0].toFixed(2) + ' ' + p0[1].toFixed(2) +
          'A' + r + ' ' + r + ' 0 ' + big + ' 1 ' + p1[0].toFixed(2) + ' ' + p1[1].toFixed(2) +
          'L' + q1[0].toFixed(2) + ' ' + q1[1].toFixed(2) +
          'A' + ri + ' ' + ri + ' 0 ' + big + ' 0 ' + q0[0].toFixed(2) + ' ' + q0[1].toFixed(2) + 'Z';
        return '<path d="' + d + '" fill="' + color + '" stroke="#fff" stroke-width="1.5"><title>' +
          escHtml(it.label + '：' + v + ' 条（' + (v / total * 100).toFixed(1) + '%）') + '</title></path>';
      }).join('');

      const cText = String(centerText == null ? total : centerText);
      const cSize = cText.length >= 6 ? 11 : (cText.length >= 5 ? 13 : (cText.length >= 4 ? 17 : 20));
      const center = '<text x="' + cx + '" y="' + (cy - 1) + '" text-anchor="middle" class="zk-dash-axis" ' +
        'style="font-size:' + cSize + 'px;font-weight:700;fill:#1677ff">' + escHtml(cText) + '</text>' +
        '<text x="' + cx + '" y="' + (cy + 15) + '" text-anchor="middle" class="zk-dash-axis" style="font-size:10px">条</text>';
      return '<svg class="zk-dash-pie" viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="拦截来源占比">' +
        paths + center + '</svg>';
    }

    function zkTrendSVG(series) {
      const W = 520, H = 150, padL = 30, padR = 12, padT = 14, padB = 22;
      const innerW = W - padL - padR, innerH = H - padT - padB;
      const max = Math.max.apply(null, series.map(function (s) { return s.n; }).concat([1]));

      const pow = Math.pow(10, Math.floor(Math.log10(max)));
      const niceMax = Math.max(1, Math.ceil(max / pow) * pow);
      const n = series.length;
      const xAt = i => padL + (n <= 1 ? innerW / 2 : innerW * i / (n - 1));
      const yAt = v => padT + innerH * (1 - v / niceMax);
      const barW = Math.max(2, Math.min(18, innerW / Math.max(n, 1) * 0.55));
      const bars = series.map(function (s, i) {
        if (!s.n) return '';
        const y = yAt(s.n), h = padT + innerH - y;
        return '<rect x="' + (xAt(i) - barW / 2).toFixed(2) + '" y="' + y.toFixed(2) +
          '" width="' + barW.toFixed(2) + '" height="' + Math.max(0.8, h).toFixed(2) +
          '" rx="1.5" fill="#bae0ff"><title>' + escHtml(s.day + '：' + s.n + ' 条') + '</title></rect>';
      }).join('');
      const pts = series.map(function (s, i) { return xAt(i).toFixed(2) + ',' + yAt(s.n).toFixed(2); }).join(' ');
      const area = 'M' + xAt(0).toFixed(2) + ',' + (padT + innerH).toFixed(2) + ' L' +
        series.map(function (s, i) { return xAt(i).toFixed(2) + ',' + yAt(s.n).toFixed(2); }).join(' L') +
        ' L' + xAt(n - 1).toFixed(2) + ',' + (padT + innerH).toFixed(2) + 'Z';

      const grid = [0, niceMax / 2, niceMax].map(function (v) {
        const y = yAt(v).toFixed(2);
        return '<line x1="' + padL + '" y1="' + y + '" x2="' + (W - padR) + '" y2="' + y +
          '" stroke="#eef2f7" stroke-width="1"/>' +
          '<text x="' + (padL - 5) + '" y="' + (Number(y) + 3.5).toFixed(2) + '" text-anchor="end" class="zk-dash-axis">' +
          (v >= 1000 ? (v / 1000).toFixed(1) + 'k' : Math.round(v)) + '</text>';
      }).join('');

      const tickIdx = n <= 2 ? [0, n - 1] : [0, Math.floor((n - 1) / 2), n - 1];
      const xLabels = tickIdx.map(function (i) {
        const d = series[i].day.slice(5);
        const anchor = i === 0 ? 'start' : (i === n - 1 ? 'end' : 'middle');
        return '<text x="' + xAt(i).toFixed(2) + '" y="' + (H - 6) + '" text-anchor="' + anchor +
          '" class="zk-dash-axis">' + escHtml(d) + '</text>';
      }).join('');
      return '<svg class="zk-dash-line" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" role="img" aria-label="拦截趋势">' +
        grid + bars +
        '<path d="' + area + '" fill="rgba(22,119,255,.08)"/>' +
        '<polyline points="' + pts + '" fill="none" stroke="#1677ff" stroke-width="2" ' +
        'stroke-linejoin="round" stroke-linecap="round"/>' + xLabels + '</svg>';
    }

    function buildAboutDash(root) {
      const host = root.querySelector('#zk-about-dash');
      if (!host) return;
      if (getScriptCfg().adStats === false) {
        host.innerHTML = '<div class="zk-dash"><div class="zk-dash-head"><div class="zk-dash-title">' +
          '\u{1F4CA} 拦截数据看板<span>已关闭</span></div></div>' +
          '<div class="zk-dash-empty"><div class="zk-dash-empty-icon">\u{1F4A4}</div>' +
          '<div class="zk-dash-empty-t">统计功能当前处于关闭状态</div>' +
          '<div class="zk-dash-empty-d">在左侧「性能与高级 → 统计与显示」中重新开启「广告拦截统计」后，这里会重新开始记录数据（历史累计不受影响）。</div>' +
          '</div></div>';
        return;
      }
      const kindTotals = ncStatsKindTotals();
      const allSeries = ncStatsSeries(_zkDashRange);
      const segTotal = NC_STAT_KINDS.reduce(function (a, o) { return a + (kindTotals[o.k] || 0); }, 0);
      const todayRec = ncStatsDaily[ncTodayKey()];
      const today = (todayRec && todayRec.n) || 0;
      const rangeSum = allSeries.reduce(function (a, s) { return a + s.n; }, 0);
      const siteCount = Object.keys(siteBlocked).filter(function (h) { return siteBlocked[h] > 0; }).length;
      const hasData = segTotal > 0 || totalBlocked > 0;

      if (!hasData) {
        host.innerHTML = '<div class="zk-dash">' +
          '<div class="zk-dash-head"><div class="zk-dash-title">\u{1F4CA} 拦截数据看板<span>等待数据填充</span></div></div>' +
          '<div class="zk-dash-empty">' +
          '<div class="zk-dash-empty-icon">\u{1F4C8}</div>' +
          '<div class="zk-dash-empty-t">还没有可展示的数据</div>' +
          '<div class="zk-dash-empty-d">正常浏览一段时间后，这里会自动出现：累计拦截条数、按来源划分的占比扇形图、以及最近 7 / 30 / 90 天的拦截趋势折线图。' +
          '<br>所有统计都只保存在你本机（油猴存储），不会上传到任何服务器。</div>' +
          '</div></div>';
        return;
      }

      const num = v => (v > 999999 ? (v / 10000).toFixed(1) + ' 万' : String(v));
      const cards = [
        { k: '累计拦截', v: num(totalBlocked), u: ' 条' },
        { k: '今日拦截', v: num(today), u: ' 条' },
        { k: '节省时间（估算）', v: ncFmtDuration(ncSavedSeconds(totalBlocked)), u: '', sm: true },
        { k: '覆盖站点', v: num(siteCount), u: ' 个' }
      ].map(function (c) {
        return '<div class="zk-dash-card"><div class="zk-dash-card-k">' + escHtml(c.k) + '</div>' +
          '<div class="zk-dash-card-v' + (c.sm ? ' zk-dash-v-sm' : '') + '">' + escHtml(c.v) +
          '<span class="zk-dash-card-u">' + escHtml(c.u) + '</span></div></div>';
      }).join('');

      const pieItems = NC_STAT_KINDS.map(function (o) { return { k: o.k, label: o.label, value: kindTotals[o.k] || 0 }; });

      const pieSVG = zkPieSVG(pieItems, 132, segTotal);
      const legend = pieItems.map(function (it, i) {
        const pct = segTotal > 0 ? (it.value / segTotal * 100) : 0;
        return '<div class="zk-dash-legend-row">' +
          '<span class="zk-dash-dot" style="background:' + ZK_DASH_COLORS[i % ZK_DASH_COLORS.length] + '"></span>' +
          '<span class="zk-dash-legend-name">' + escHtml(it.label) + '</span>' +
          '<span class="zk-dash-legend-val">' + it.value + '</span>' +
          '<span class="zk-dash-legend-pct">' + pct.toFixed(1) + '%</span></div>';
      }).join('');

      const rangeBtns = [7, 30, 90].map(function (d) {
        return '<button type="button" data-range="' + d + '"' + (d === _zkDashRange ? ' class="on"' : '') + '>近 ' + d + ' 天</button>';
      }).join('');

      host.innerHTML = '<div class="zk-dash">' +
        '<div class="zk-dash-head">' +
        '<div class="zk-dash-title">\u{1F4CA} 拦截数据看板<span>仅统计本机 · 不上传</span></div>' +
        '<div class="zk-dash-range">' + rangeBtns + '</div>' +
        '</div>' +
        '<div class="zk-dash-cards">' + cards + '</div>' +
        '<div class="zk-dash-grid">' +
        '<div class="zk-dash-panel"><div class="zk-dash-panel-t">拦截来源占比</div>' +
        '<div class="zk-dash-pie-wrap">' + pieSVG + '<div class="zk-dash-legend">' + legend + '</div></div></div>' +
        '<div class="zk-dash-panel"><div class="zk-dash-panel-t">拦截趋势 · 近 ' + _zkDashRange + ' 天共 ' + rangeSum + ' 条</div>' +
        zkTrendSVG(allSeries) + '</div>' +
        '</div>' +
        '<p class="zk-dash-note">「节省时间」为估算值：按每条广告 ' + NC_SEC_PER_AD + ' 秒计算（业界对「被打断后重新聚焦」的成本常引用 2~4 秒区间），' +
        '仅供参考，不代表精确测量。按天数据仅保留最近 ' + NC_STATS_KEEP_DAYS + ' 天。</p>' +
        '</div>';

      host.querySelectorAll('.zk-dash-range button').forEach(function (b) {
        b.addEventListener('click', function () {
          const d = parseInt(b.getAttribute('data-range'), 10);
          if (!(d > 0) || d === _zkDashRange) return;
          _zkDashRange = d;
          buildAboutDash(root);
          try { tTree(host); } catch (e) {}
        });
      });

      try { tTree(host); } catch (e) {}
    }

      function renderDiag(root) {
        if (!root) return;
        const box = root.querySelector('#zk-aw-diag');
        if (!box) return;
        const cfg = getScriptCfg();
        const modeMap = { all: '全部站点', only: '仅名单内生效', except: '名单内不生效' };
        const mode = ncSiteScopeMode();
        const ee = NC_EARLY_EXIT;
        const statOn = cfg.adStats !== false;

        const UI_KEYS = { uiTheme: 1, uiThemeAskOff: 1, shortcutPanel: 1, shortcutPause: 1, shortcutYtp: 1 };
        let enabled = 0;
        try {
          Object.keys(cfg).forEach(function (k) {
            if (UI_KEYS[k]) return;
            if (typeof cfg[k] === 'boolean' && cfg[k]) enabled++;
          });
        } catch (e) {}
        const errs = (NC_ERR_LOG || []).slice(-3).reverse();
        const host = HOST || (location && location.hostname) || '—';

        const selRows = ncSelectorHealthForHost(host);
        const rows = [
          ['当前域名', escHtml(host)],
          ['生效范围', escHtml(modeMap[mode] || mode)],
          ['已启用功能', enabled + ' 项'],
          ['本次拦截', statOn ? String(STATS.skippedAds || 0) + ' 条' : '统计已关闭'],
          ['本站累计', statOn ? String(siteBlocked[host] || 0) + ' 条' : '—']
        ];
        const stCls = ee ? 'bad' : 'ok';
        const stTitle = ee ? '本站已暂停（' + escHtml(ee.title || '早退') + '）' : '脚本在本站正常运行';
        const stDesc = ee
          ? escHtml(ee.hint || '') + (ee.match ? '<br>命中条目：<b>' + escHtml(ee.match) + '</b>' : '')
          : '广告过滤 / 外观增强等已按左侧开关生效；改动即时保存。';
        box.innerHTML = ''
          + '<div class="zk-aw-diag-st ' + stCls + '">'
          +   '<span class="zk-aw-diag-dot"></span>'
          +   '<div><div class="zk-aw-diag-st-t">' + stTitle + '</div><div class="zk-aw-diag-st-d">' + stDesc + '</div></div>'
          + '</div>'
          + '<dl class="zk-aw-kv">' + rows.map(function (r) {
                return '<dt>' + r[0] + '</dt><dd>' + r[1] + '</dd>';
              }).join('') + '</dl>'
          + '<div class="zk-aw-info zk-aw-diag-err">'
          +   '<div class="zk-aw-info-t"><span class="zk-aw-info-dot tip"></span>最近错误</div>'
          +   (errs.length
                ? '<ul>' + errs.map(function (e) {
                    const when = (function () { try { return new Date(e.t).toLocaleTimeString(); } catch (x) { return ''; } })();
                    return '<li>' + escHtml(when) + ' · ' + escHtml(String(e.msg || '').slice(0, 90)) + '</li>';
                  }).join('') + '</ul>'
                : '<ul><li>无异常记录</li></ul>')
          + '</div>'
          + '<div class="zk-aw-info zk-aw-sel">'
          +   '<div class="zk-aw-info-t"><span class="zk-aw-info-dot ok"></span>' + escHtml(t('diag.selTitle')) + '</div>'
          +   (selRows.length
                ? '<ul>' + selRows.map(function (r) {
                    const hit = r.hits > 0;
                    return '<li><code>' + escHtml(r.sel) + '</code> ' + escHtml(r.use)
                      + ' — <b class="' + (hit ? 'zk-aw-sel-hit' : 'zk-aw-sel-miss') + '">'
                      + escHtml(hit ? t('diag.selHits', { n: r.hits }) : (r.hits === 0 ? t('diag.selMiss') : '选择器异常')) + '</b></li>';
                  }).join('') + '</ul>'
                  + '<div class="zk-aw-sel-note">' + escHtml(t('diag.selNote')) + '</div>'
                : '<ul><li>' + escHtml(t('diag.selEmpty')) + '</li></ul>')
          + '</div>'
          + (function () {

              const cs = (cfg && cfg.cloudSync) || {};
              const nlSwitch = {
                favicon: cfg.baidulogo ? t('netlog.on') : t('netlog.off'),
                baiduLink: cfg.baidulianjie ? t('netlog.on') : t('netlog.off'),
                translate: cfg.selectionSearch ? t('netlog.on') : t('netlog.off'),
                captcha: (cfg.captchaApiFast || cfg.captchaApiPrecise || cfg.captchaYunmaToken) ? t('netlog.configured') : t('netlog.unconfigured'),
                cloud: cs.enabled ? t('netlog.on') + '（' + escHtml(String(cs.type || 'webdav')) + '）' : t('netlog.off'),
                icon: t('netlog.manual')
              };
              const entries = (_ncNetLog || []).slice().reverse();
              return '<div class="zk-aw-info zk-aw-netlog">'
                + '<div class="zk-aw-info-t"><span class="zk-aw-info-dot ok"></span>' + escHtml(t('netlog.title')) + '</div>'
                + (entries.length
                    ? '<ul>' + entries.map(function (e) {
                        let when = '';
                        try { when = new Date(e.last).toLocaleTimeString(); } catch (x) {}
                        return '<li><code>' + escHtml(e.host) + '</code> ' + escHtml(t('netlog.tag.' + e.tag) || e.tag)
                          + ' — ' + e.n + ' 次 · ' + escHtml(when) + ' · ' + escHtml(nlSwitch[e.tag] || '') + '</li>';
                      }).join('') + '</ul>'
                    + '<div class="zk-aw-sel-note">' + escHtml(t('netlog.note')) + '</div>'
                    : '<ul><li>' + escHtml(t('netlog.empty')) + '</li></ul>')
                + '</div>';
            })()
          + '<div class="zk-aw-diag-acts">'
          +   (ee ? '<button class="zk-aw-back zk-aw-diag-fix" type="button">一键解除本站暂停</button>' : '')
          +   '<button class="zk-aw-back zk-aw-diag-copy" type="button">复制诊断报告</button>'
          +   '<button class="zk-aw-back zk-aw-diag-copy-sel" type="button">' + escHtml(t('diag.selCopy')) + '</button>'
          + '</div>';
        const copyBtn = box.querySelector('.zk-aw-diag-copy');
        if (copyBtn) copyBtn.addEventListener('click', function () {

          const gen = root.querySelector('#zk-fb-gen'), cp = root.querySelector('#zk-fb-copy');
          if (gen) gen.click();
          setTimeout(function () { if (cp) cp.click(); }, 80);
        });

        const selCopyBtn = box.querySelector('.zk-aw-diag-copy-sel');
        if (selCopyBtn) selCopyBtn.addEventListener('click', function () {
          try { ncCopyText(ncBuildSelectorDiagText(ncSelectorHealthForHost(host), host)); } catch (e) {}
          try { if (typeof zkToast === 'function') zkToast(t('diag.selCopied'), { type: 'ok', dur: 1600 }); } catch (e) {}
        });

        try { tTree(box); } catch (e) {}
        const fixBtn = box.querySelector('.zk-aw-diag-fix');
        if (fixBtn) fixBtn.addEventListener('click', function () {
          try { if (typeof ncOpenRescue === 'function') ncOpenRescue(); } catch (e) {}
        });
      }

    function buildAboutUI(root) {

      const CX = 230, CY = 230, R1 = 96, R2 = 168;
      function arc(a0, a1) {
        function pt(r, a) { return [CX + r * Math.cos(a * Math.PI / 180), CY + r * Math.sin(a * Math.PI / 180)]; }
        const p0 = pt(R2, a0), p1 = pt(R2, a1), p2 = pt(R1, a1), p3 = pt(R1, a0);
        const large = (a1 - a0) > 180 ? 1 : 0;
        return 'M' + p0[0].toFixed(2) + ',' + p0[1].toFixed(2)
          + ' A' + R2 + ',' + R2 + ' 0 ' + large + ' 1 ' + p1[0].toFixed(2) + ',' + p1[1].toFixed(2)
          + ' L' + p2[0].toFixed(2) + ',' + p2[1].toFixed(2)
          + ' A' + R1 + ',' + R1 + ' 0 ' + large + ' 0 ' + p3[0].toFixed(2) + ',' + p3[1].toFixed(2) + ' Z';
      }

      const sectors = [
        { key: 'data', a0: -148.5, a1: -31.5, fill: 'url(#zk-aw-g1)', icon: '📊', title: '数据看板', sub: '拦截统计 · 趋势', accent: '#1677ff', desc: '累计拦截、来源占比、近 7 / 30 / 90 天趋势，只统计本机。' },
        { key: 'feedback', a0: -28.5, a1: 88.5, fill: 'url(#zk-aw-g2)', icon: '💬', title: '问题反馈', sub: '一键报告 · 脱敏', accent: '#06b6d4', desc: '填一句现象生成脱敏报告，可直达 Gitee / 问卷，截图可粘贴。' },
        { key: 'diag', a0: 91.5, a1: 208.5, fill: 'url(#zk-aw-g3)', icon: '🩺', title: '本页体检', sub: '状态 · 排障', accent: '#8b5cf6', desc: '看本站是否生效、启用了哪些功能、最近有没有报错，一键复制诊断报告。' }
      ];

      function tangentRot(mid) {
        let r = mid + 90;
        while (r > 90) r -= 180;
        while (r <= -90) r += 180;
        return r;
      }
      const RM = (R1 + R2) / 2;
      function radialPt(r, a) { return [CX + r * Math.cos(a * Math.PI / 180), CY + r * Math.sin(a * Math.PI / 180)]; }
      const segHtml = sectors.map(function (s) {
        const d = arc(s.a0, s.a1);
        const mid = (s.a0 + s.a1) / 2;
        const pos = radialPt(RM, mid);
        const lx = +pos[0].toFixed(2), ly = +pos[1].toFixed(2);
        const rot = +tangentRot(mid).toFixed(1);

        return '<g class="zk-aw-g" data-sec="' + s.key + '" tabindex="0" role="button" aria-label="' + escAttr(s.title + '：' + s.sub) + '">'
          + '<path class="zk-aw-seg" d="' + d + '" fill="' + s.fill + '"></path>'
          + '<g class="zk-aw-label-g" transform="rotate(' + rot + ' ' + lx + ' ' + ly + ')">'
          + '<text class="zk-aw-ico" x="' + lx + '" y="' + (ly - 20) + '" text-anchor="middle">' + s.icon + '</text>'
          + '<text class="zk-aw-lab" x="' + lx + '" y="' + (ly + 4) + '" text-anchor="middle">' + escHtml(s.title) + '</text>'
          + '<text class="zk-aw-sub" x="' + lx + '" y="' + (ly + 22) + '" text-anchor="middle">' + escHtml(s.sub) + '</text>'
          + '</g>'
          + '</g>';
      }).join('');

      root.innerHTML = `
        <style>
          .zk-aw{position:relative;padding:2px 0 18px;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","Microsoft YaHei",sans-serif;color:#0f172a}
          .zk-aw *{box-sizing:border-box}
          .zk-aw-stage{position:relative;display:flex;justify-content:center;align-items:center;padding:14px 0 2px;min-height:430px;overflow:hidden}
          .zk-aw-stage::before{content:'';position:absolute;width:440px;height:440px;border-radius:50%;background:radial-gradient(circle at 50% 44%,rgba(22,119,255,.16),rgba(6,182,212,.08) 45%,transparent 68%);filter:blur(8px);pointer-events:none}
          .zk-aw-stage[hidden],.zk-aw-detail[hidden],.zk-aw-intro[hidden]{display:none!important}
          .zk-aw-wheel{width:min(460px,84vw);height:auto;overflow:visible;animation:zk-aw-float 7s ease-in-out infinite}
          @keyframes zk-aw-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
          
          .zk-aw-ring{transform-origin:230px 230px;opacity:.75}
          .zk-aw-wheel:hover .zk-aw-ring{animation:zk-aw-spin 5s linear 1}
          .zk-aw-wheel:hover .zk-aw-core-hint{animation:zk-aw-spin 6s linear 1 reverse}
          @keyframes zk-aw-spin{to{transform:rotate(360deg)}}
          .zk-aw-g{cursor:pointer;outline:none;transform-origin:230px 230px;transition:transform .3s cubic-bezier(.2,.8,.2,1),filter .3s}
          .zk-aw-g:hover,.zk-aw-g:focus-visible{transform:scale(1.035);filter:brightness(1.06) drop-shadow(0 10px 22px rgba(22,119,255,.24))}
          .zk-aw-g:focus-visible .zk-aw-seg{stroke:#fff;stroke-width:4}
          .zk-aw-g,.zk-aw-core-g,.zk-aw-wheel{outline:none!important}
          .zk-aw-g:focus,.zk-aw-g:focus-visible,.zk-aw-core-g:focus,.zk-aw-core-g:focus-visible{outline:none!important}
          .zk-aw *{-webkit-tap-highlight-color:transparent}
          .zk-aw-back:focus-visible{outline:2px solid rgba(22,119,255,.45);outline-offset:2px}
          .zk-aw-seg{stroke:rgba(255,255,255,.72);stroke-width:2.5;stroke-linejoin:round}
    #zk-set-settings-box.zk-nc-dark .zk-aw-seg{stroke:rgba(255,255,255,.34)}
          .zk-aw-ico{font-size:22px;pointer-events:none}
          .zk-aw-lab{fill:#fff;font-size:16px;font-weight:700;letter-spacing:.5px;pointer-events:none;text-shadow:0 1px 2px rgba(15,23,42,.18)}
          .zk-aw-sub{fill:rgba(255,255,255,.82);font-size:11px;pointer-events:none}
          .zk-aw-core-g{cursor:pointer;transform-origin:230px 230px;transition:transform .25s,filter .25s}
          .zk-aw-core-g:hover,.zk-aw-core-g:focus-visible{transform:scale(1.03);filter:drop-shadow(0 10px 24px rgba(22,119,255,.22))}
          .zk-aw-core-g:focus-visible .zk-aw-core{stroke:#1677ff;stroke-width:3}
          .zk-aw-core-hint{transform-origin:230px 230px;transition:stroke .25s}
          .zk-aw-core-g:hover .zk-aw-core-hint,.zk-aw-core-g:focus-visible .zk-aw-core-hint{stroke:rgba(22,119,255,.55)}
          .zk-aw-core{fill:#fff;stroke:rgba(22,119,255,.18);stroke-width:2;filter:drop-shadow(0 8px 24px rgba(22,119,255,.18))}
          .zk-aw-core-name{fill:#0f172a;font-size:20px;font-weight:800;letter-spacing:.3px}
          .zk-aw-core-ver{fill:#64748b;font-size:11px}
          .zk-aw-core-tag{fill:#94a3b8;font-size:10px;letter-spacing:2px}
          .zk-aw-pane p{font-size:12px;line-height:1.75;color:#475569;margin:0 0 10px}
          
          .zk-aw-lead{font-size:12.5px;line-height:1.7;color:#475569;margin:0 0 14px}
          .zk-aw-info{border:1px solid #e4eefb;border-radius:12px;padding:11px 13px 9px;margin:0 0 10px;background:linear-gradient(180deg,#fff,#f7fbff)}
          .zk-aw-info-t{display:flex;align-items:center;gap:7px;font-size:12.5px;font-weight:700;color:#0f2740;margin-bottom:6px}
          .zk-aw-info-dot{width:7px;height:7px;border-radius:50%;flex:none;box-shadow:0 0 0 3px rgba(22,119,255,.12)}
          .zk-aw-info-dot.ok{background:#1677ff}
          .zk-aw-info-dot.safe{background:#12b886}
          .zk-aw-info-dot.tip{background:#f59e0b}
          .zk-aw-info ul{margin:0;padding:0;list-style:none}
          .zk-aw-info li{position:relative;font-size:12px;line-height:1.7;color:#475569;padding-left:13px;margin:0 0 3px}
          .zk-aw-info li:before{content:'';position:absolute;left:2px;top:.62em;width:4px;height:4px;border-radius:50%;background:#a9c3e0}
          .zk-aw-info li b{color:#0b5ed7;font-weight:600}
          .zk-aw-pane p b{color:#0f172a}
          .zk-aw-goto-fb{margin-top:14px;border-color:#1677ff;color:#1677ff}
          .zk-aw-preview{position:absolute;z-index:8;width:238px;padding:12px 14px 11px;border-radius:14px;background:linear-gradient(135deg,rgba(255,255,255,.84),rgba(255,255,255,.56));backdrop-filter:blur(20px) saturate(1.7);-webkit-backdrop-filter:blur(20px) saturate(1.7);border:1px solid rgba(255,255,255,.92);box-shadow:0 20px 55px rgba(15,23,42,.18),inset 0 1px 0 rgba(255,255,255,.95);opacity:0;transform:translateY(6px) scale(.98);transition:opacity .18s,transform .18s;pointer-events:none}
          .zk-aw-preview.show{opacity:1;transform:none}
          .zk-aw-preview b{display:block;font-size:14px;margin-bottom:4px}
          .zk-aw-preview b i{display:inline-block;width:6px;height:6px;border-radius:50%;margin-right:6px;vertical-align:middle}
          .zk-aw-preview p{margin:0;font-size:12px;line-height:1.55;color:#475569}
          .zk-aw-preview span{display:inline-block;margin-top:8px;font-size:11px;color:#1677ff;font-weight:600}
          .zk-aw-tagline{text-align:center;color:#64748b;font-size:12px;margin:0 0 2px}
          .zk-aw-tip{text-align:center;color:#94a3b8;font-size:11px;letter-spacing:.3px;margin:2px 0 4px}

          
          .zk-aw-diag-st{display:flex;gap:9px;align-items:flex-start;padding:11px 13px;border-radius:12px;border:1px solid var(--nc-card-bd);background:var(--nc-card);margin:0 0 12px}
          .zk-aw-diag-st.ok{border-color:rgba(34,197,94,.38)}
          .zk-aw-diag-st.bad{border-color:rgba(245,158,11,.48)}
          .zk-aw-diag-dot{width:8px;height:8px;border-radius:50%;margin-top:5px;flex:none;box-shadow:0 0 0 3px rgba(34,197,94,.14)}
          .zk-aw-diag-st.ok .zk-aw-diag-dot{background:#22c55e}
          .zk-aw-diag-st.bad .zk-aw-diag-dot{background:#f59e0b;box-shadow:0 0 0 3px rgba(245,158,11,.16)}
          .zk-aw-diag-st-t{font-size:12.5px;font-weight:700;color:var(--nc-ink)}
          .zk-aw-diag-st-d{font-size:11.5px;line-height:1.65;color:var(--nc-ink2);margin-top:2px}
          .zk-aw-diag-st-d b{color:var(--nc-accent)}
          .zk-aw-kv{display:grid;grid-template-columns:86px 1fr;gap:7px 10px;margin:0 0 12px;font-size:12px}
          .zk-aw-kv dt{color:var(--nc-ink3);margin:0}
          .zk-aw-kv dd{margin:0;color:var(--nc-ink);font-weight:600;word-break:break-all}
          .zk-aw-diag-err ul li{font-size:11.5px}
          .zk-aw-diag-acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:2px}
          .zk-aw-diag-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:12px;padding-top:10px;border-top:1px dashed var(--nc-card-bd);flex-wrap:wrap}
          .zk-aw-diag-ver{font-size:11.5px;color:var(--nc-ink3)}
          
          .zk-aw-sel ul{margin:0;padding:0;list-style:none}
          .zk-aw-sel li{position:relative;font-size:12px;line-height:1.7;color:#475569;padding-left:13px;margin:0 0 3px}
          .zk-aw-sel li:before{content:'';position:absolute;left:2px;top:.62em;width:4px;height:4px;border-radius:50%;background:#a9c3e0}
          .zk-aw-sel code{font-family:Consolas,monospace;font-size:11.5px;background:var(--nc-field);border:1px solid var(--nc-card-bd);border-radius:5px;padding:1px 5px;word-break:break-all}
          .zk-aw-sel-hit{color:#16a34a}
          .zk-aw-sel-miss{color:#dc2626}
          .zk-aw-sel-note{font-size:11px;line-height:1.6;color:var(--nc-ink3);margin-top:6px}
          .zk-aw-changelog{margin-top:0}
          .zk-aw-detail{animation:zk-aw-in .28s ease both}
          @keyframes zk-aw-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
          .zk-aw-dhead{display:flex;align-items:center;gap:10px;margin:0 0 12px;padding:8px 0 10px;border-bottom:1px solid #e2e8f0;position:sticky;top:0;z-index:6;background:rgba(255,255,255,.92);backdrop-filter:blur(8px)}
          .zk-aw-back{border:1px solid #cbd5e1;background:#fff;color:#334155;border-radius:9px;padding:6px 11px;font-size:12px;cursor:pointer;transition:.18s}
          .zk-aw-back:hover{border-color:#1677ff;color:#1677ff;background:#f0f7ff}
          .zk-aw-dtitle{font-size:15px;font-weight:700;color:#0f172a}
          .zk-aw-pane{display:none}
          .zk-aw-pane.active{display:block}
          .zk-aw-more{display:inline-flex;align-items:center;gap:6px;margin-top:12px;border:1px solid #cbd5e1;background:#fff;color:#1677ff;border-radius:9px;padding:8px 13px;font-size:12px;cursor:pointer}
          .zk-aw-more:hover{background:#f0f7ff;border-color:#1677ff}
          .zk-aw-intro{margin-top:10px;border-top:1px dashed #e2e8f0;padding-top:10px}
          .zk-aw-intro summary{cursor:pointer;color:#64748b;font-size:12px;outline:none}
          .zk-aw-intro .zk-about-intro-body{font-size:12px;line-height:1.75;color:#475569;padding-top:8px}
          .zk-aw-intro .zk-about-links{font-size:12px;color:#64748b}
          .zk-aw-intro a{color:#1677ff;text-decoration:none}
          .zk-aw-intro a:hover{text-decoration:underline}
          @media (max-width:720px){.zk-aw-wheel{width:min(360px,92vw)}.zk-aw-preview{width:210px}.zk-aw-lab{font-size:14px}.zk-aw-sub{font-size:10px}}
          @media (prefers-reduced-motion:reduce){.zk-aw-wheel,.zk-aw-ring,.zk-aw-core-hint{animation:none}.zk-aw-g{transition:none}}
        </style>
        <div class="zk-about zk-aw">
          <div class="zk-aw-stage">
            <svg class="zk-aw-wheel" viewBox="0 0 460 460" role="group" aria-label="关于 NetClean 的三个入口">
              <defs>
                <linearGradient id="zk-aw-g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1677ff"/><stop offset="1" stop-color="#5aa2ff"/></linearGradient>
                <linearGradient id="zk-aw-g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#06b6d4"/><stop offset="1" stop-color="#22d3ee"/></linearGradient>
                <linearGradient id="zk-aw-g3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6366f1"/><stop offset="1" stop-color="#a78bfa"/></linearGradient>
              </defs>
              <circle class="zk-aw-ring" cx="230" cy="230" r="192" fill="none" stroke="rgba(22,119,255,.30)" stroke-width="2" stroke-dasharray="2 11" stroke-linecap="round"/>
              ${segHtml}
              <g class="zk-aw-core-g" data-sec="about" tabindex="0" role="button" aria-label="关于 NetClean：脚本简介与隐私说明">
                <circle class="zk-aw-core-hint" cx="230" cy="230" r="86" fill="none" stroke="rgba(22,119,255,.18)" stroke-width="1.4" stroke-dasharray="3 6"></circle>
                <circle class="zk-aw-core" cx="230" cy="230" r="78"></circle>
                <text class="zk-aw-core-name" x="230" y="224" text-anchor="middle">NetClean</text>
                <text class="zk-aw-core-ver" x="230" y="246" text-anchor="middle">v${escHtml(VERSION)}</text>
                <text class="zk-aw-core-tag" x="230" y="264" text-anchor="middle">点击了解</text>
              </g>
            </svg>
            <div class="zk-aw-preview" role="status" aria-live="polite"></div>
          </div>
          <div class="zk-aw-tagline">广告过滤 · 划词搜索 · 验证码识别 · 视频下载 · 外观增强</div>
          <div class="zk-aw-tip">悬停预览 · 点击进入</div>
          <div class="zk-aw-detail" hidden>
            <div class="zk-aw-dhead"><button class="zk-aw-back" type="button">← 返回导航</button><div class="zk-aw-dtitle"></div></div>
            <div class="zk-aw-pane" data-aw-pane="data">
              <div id="zk-about-dash"></div>
              <p class="zk-about-desc">数据只统计本机，不上传。近 7 / 30 / 90 天趋势，按天数据保留 90 天；「节省时间」为估算值，仅供参考。</p>
            </div>
            <div class="zk-aw-pane" data-aw-pane="feedback">
              <div class="zk-fb" id="zk-fb">
                <p class="zk-fb-desc">遇到问题？填一句现象，点「生成报告」。报告只在本机生成、不会自动上传；密码 / Token / 名单内容会自动脱敏，确认后再发到反馈渠道。</p>
                <textarea class="zk-fb-input" id="zk-fb-input" placeholder="简单描述发生了什么：哪个页面、点了什么、期望 vs 实际"></textarea>
                <div class="zk-fb-opts">
                  <label><input type="checkbox" id="zk-fb-opt-url"> 包含完整 URL（默认去掉 ? 参数与 # 片段）</label>
                  <label><input type="checkbox" id="zk-fb-opt-cfg" checked> 包含开关快照（敏感项脱敏）</label>
                  <label><input type="checkbox" id="zk-fb-opt-err" checked> 包含最近错误日志</label>
                </div>
                <div class="zk-fb-actions">
                  <button class="zkss-btn" id="zk-fb-gen">生成报告</button>
                  <button class="zkss-btn" id="zk-fb-copy">复制</button>
                  <button class="zkss-btn" id="zk-fb-dl">下载 .txt</button>
                  <button class="zkss-btn" id="zk-fb-gitee">🔗 完整报告 → Gitee</button>
                  <button class="zkss-btn" id="zk-fb-form">📝 精简报告 → 问卷</button>
                  <button class="zkss-btn" id="zk-fb-github">GitHub（海外）</button>
                </div>
                <p class="zk-fb-tip">Gitee：完整报告 + 截图都能直接 Ctrl+V；问卷：短字段自动带上，精简报告粘贴到「诊断报告」，截图上传到「截图」题。</p>
                <textarea class="zk-fb-out" id="zk-fb-out" readonly placeholder="生成的报告会出现在这里"></textarea>
                <div class="zk-fb-shot" id="zk-fb-shot" tabindex="0">
                  <div class="zk-fb-shot-hint">📷 <b>截图</b>：按 <b>Win+Shift+S</b>（Windows）或 <b>Cmd+Shift+4</b>（Mac）截图，然后点这里按 <b>Ctrl+V</b> 粘贴预览。脚本无法读取你的屏幕，截图需你手动附到反馈里。</div>
                  <img class="zk-fb-shot-img" id="zk-fb-shot-img" alt="截图预览" style="display:none">
                  <div class="zk-fb-shot-acts">
                    <button class="zkss-btn" id="zk-fb-shot-save" style="display:none">下载截图</button>
                    <button class="zkss-btn" id="zk-fb-shot-clear" style="display:none">移除</button>
                  </div>
                </div>
                <p class="zk-fb-privacy">隐私：报告只在本机生成，不含密码 / Token / 验证码 API / 云同步地址 / 名单内容；是否发送、发到哪里由你决定。</p>
              </div>
            </div>
            <div class="zk-aw-pane" data-aw-pane="about">
              <p class="zk-aw-lead">一体化浏览器增强脚本，功能全部在左侧分类里逐项开关。</p>
              <div class="zk-aw-info">
                <div class="zk-aw-info-t"><span class="zk-aw-info-dot ok"></span>能做什么</div>
                <ul>
                  <li>全站广告与弹窗过滤（贴片 / 悬浮 / 内嵌框架）</li>
                  <li>划词搜索与翻译 · 验证码识别 · 视频下载与画质</li>
                  <li>暗黑 / 护眼 / 搜索结果美化等外观增强</li>
                  <li>论坛社区增强：楼层号 / 新标签打开 / 快捷分享</li>
                </ul>
              </div>
              <div class="zk-aw-info">
                <div class="zk-aw-info-t"><span class="zk-aw-info-dot safe"></span>不会做什么</div>
                <ul>
                  <li>不上传任何浏览记录，过滤规则全部本地运行</li>
                  <li>仅在你主动开启并填好接口后，验证码图片 / 翻译文字才会发往<b>你自己选的</b>第三方</li>
                  <li>云同步只写进<b>你自己填的</b>服务器</li>
                </ul>
              </div>
              <div class="zk-aw-info">
                <div class="zk-aw-info-t"><span class="zk-aw-info-dot tip"></span>遇到问题</div>
                <ul>
                  <li>只停这一个站：设置面板 → 名单管理 → ① 站点级 · 生效范围（模式切为「名单内不生效」并填当前域名）</li>
                  <li>全部暂停：菜单「⏸️ 暂停全部网站净化」</li>
                  <li>本站没生效：菜单「🔍 本页为什么没净化？」</li>
                </ul>
              </div>
              <button class="zk-aw-back zk-aw-goto-fb" type="button">去问题反馈 →</button>
            </div>
            <div class="zk-aw-pane" data-aw-pane="diag">
              <div id="zk-aw-diag" class="zk-aw-diag"></div>
              <div class="zk-aw-diag-foot">
                <span class="zk-aw-diag-ver">NetClean v${escHtml(VERSION)}</span>
                <button class="zk-aw-more zk-aw-changelog" type="button">完整更新日志（GitHub）→</button>
              </div>
            </div>
          </div>

        </div>`;

      buildAboutDash(root);
      ncWireFeedback(root);

      const stage = root.querySelector('.zk-aw-stage');
      const detail = root.querySelector('.zk-aw-detail');
      const preview = root.querySelector('.zk-aw-preview');
      const titleEl = root.querySelector('.zk-aw-dtitle');
      const panes = Array.prototype.slice.call(root.querySelectorAll('.zk-aw-pane'));
      const back = root.querySelector('.zk-aw-back');
      const footEls = Array.prototype.slice.call(root.querySelectorAll('.zk-aw-tagline,.zk-aw-tip'));
      const ABOUT = { key: 'about', title: '关于 NetClean', sub: '脚本简介 · 隐私', accent: '#1677ff', desc: '广告过滤 · 划词搜索 · 验证码识别 · 视频下载 · 外观增强。' };
      const meta = { about: ABOUT };
      sectors.forEach(function (s) { meta[s.key] = s; });
      let activeKey = '';

      function placePreview(e) {
        const r = stage.getBoundingClientRect();
        const pw = preview.offsetWidth || 238, ph = preview.offsetHeight || 96;
        const localX = e ? e.clientX - r.left : r.width / 2;

        let left = localX + (localX > r.width / 2 ? 18 : -pw - 18);
        if (left < 8) left = localX + 18;
        if (left + pw > r.width - 8) left = localX - pw - 18;
        let top = (e ? e.clientY - r.top : r.height / 2) - 26;
        left = Math.max(8, Math.min(left, r.width - pw - 8));
        top = Math.max(8, Math.min(top, r.height - ph - 8));
        preview.style.left = left + 'px';
        preview.style.top = top + 'px';
      }
      function showPreview(key, e) {
        const m = meta[key]; if (!m) return;
        preview.innerHTML = '<b><i style="background:' + m.accent + '"></i>' + escHtml(m.title) + '</b><p>' + escHtml(m.desc) + '</p><span>查看详情 →</span>';
        preview.classList.add('show');
        placePreview(e);
      }
      function hidePreview() { preview.classList.remove('show'); }

      const wheelEl = root.querySelector('.zk-aw-wheel');
      const coreEl = root.querySelector('.zk-aw-core-g');
      function raiseSector(g) {
        if (!wheelEl || !coreEl || !g || g === coreEl) return;
        if (g.nextElementSibling === coreEl) return;
        try { wheelEl.insertBefore(g, coreEl); } catch (e) {}
      }
      function openPane(key) {
        const m = meta[key]; if (!m) return;
        activeKey = key;
        stage.hidden = true; detail.hidden = false;
        footEls.forEach(function (el) { el.style.display = 'none'; });
        titleEl.textContent = twText(m.title);
        panes.forEach(function (p) { p.classList.toggle('active', p.getAttribute('data-aw-pane') === key); });
        if (key === 'diag') { try { renderDiag(root); } catch (e) { dbg('[NetClean] 体检面板渲染失败', e); } }
        hidePreview();
        try { root.scrollTop = 0; } catch (e) {}
        try { back.focus(); } catch (e) {}
      }
      function closePane(opts) {
        const prev = activeKey;
        activeKey = '';
        detail.hidden = true; stage.hidden = false;
        footEls.forEach(function (el) { el.style.display = ''; });
        hidePreview();

        if (opts && opts.silent) return;
        const g = root.querySelector('[data-sec="' + (prev || 'data') + '"]');
        try { if (g) g.focus(); } catch (e) {}
      }

      root._ncAwReset = function () {
        try { closePane({ silent: true }); } catch (e) {}
        try { root.scrollTop = 0; } catch (e) {}
      };
      function bindTarget(g, key) {
        if (!g) return;
        g.addEventListener('mouseenter', function (e) { raiseSector(g); showPreview(key, e); });
        g.addEventListener('mousemove', placePreview);
        g.addEventListener('mouseleave', hidePreview);
        g.addEventListener('focus', function () {
          raiseSector(g);
          const r = g.getBoundingClientRect();
          showPreview(key, { clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 });
        });
        g.addEventListener('blur', hidePreview);
        g.addEventListener('click', function () { openPane(key); });
        g.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openPane(key); }
        });
      }
      root.querySelectorAll('.zk-aw-g').forEach(function (g) { bindTarget(g, g.getAttribute('data-sec')); });
      bindTarget(root.querySelector('.zk-aw-core-g'), 'about');
      back.addEventListener('click', function () { closePane(); });
      const more = root.querySelector('.zk-aw-more');
      if (more) more.addEventListener('click', function () {
        try { window.open('https://github.com/bigoceans/NetClean/blob/main/CHANGELOG.md', '_blank', 'noopener'); } catch (e) {}
      });
      const gotoFb = root.querySelector('.zk-aw-goto-fb');
      if (gotoFb) gotoFb.addEventListener('click', function () { openPane('feedback'); });
    }

    function buildSelSearchUI(root) {
      const cfg = getConfig();
      let engines = cfg.selSearchEngines;
      const theme = cfg.selSearchTheme;
      const tr = cfg.selSearchTrans;
      if (!cfg.selSearchTransLook || typeof cfg.selSearchTransLook !== 'object') cfg.selSearchTransLook = { mode: 'follow', opacity: 1, glass: false };
      const look = cfg.selSearchTransLook;
      function persist() { setConfig(getConfig()); }
      let _persistTimer = null;
      function persistLater() { clearTimeout(_persistTimer); _persistTimer = setTimeout(persist, 400); }
      function trKeysHtml(t) {
        if (t.engine === 'deepl') return '<div class="zkss-field"><label>DeepL API 密钥</label><input type="text" class="zkss-deepl" value="' + escAttr(t.deeplKey) + '" placeholder="xxxx-xxxx-xxxx-xxxx:fx"></div>';
        if (t.engine === 'baidu') return '<div class="zkss-field"><label>百度翻译 AppID</label><input type="text" class="zkss-bid" value="' + escAttr(t.baiduId) + '" placeholder="AppID"></div><div class="zkss-field"><label>百度翻译密钥</label><input type="text" class="zkss-bkey" value="' + escAttr(t.baiduKey) + '" placeholder="Secret Key"></div>';
        if (t.engine === 'custom') return '<div class="zkss-field"><label>API 地址（支持 {q} {tl} {key} 占位符）</label><input type="text" class="zkss-curl" value="' + escAttr(t.customUrl) + '" placeholder="https://api.example.com/translate?q={q}&tl={tl}&key={key}"></div><div class="zkss-field"><label>API 密钥（可选）</label><input type="text" class="zkss-ckey" value="' + escAttr(t.customKey) + '" placeholder="Bearer token"></div>';
        return '';
      }
      function applyThemeLive(t) {
        const P = { dark: { bg: '42,42,46', text: '#fff', hover: '255,255,255', hop: '.18', border: 'transparent' }, light: { bg: '255,255,255', text: '#333', hover: '0,0,0', hop: '.06', border: 'rgba(0,0,0,.08)' } };
        let m = t.mode; if (m === 'auto') m = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; else if (m === 'time') m = ncThemeByTime();
        const p = P[m] || P.dark; const r = document.documentElement;
        r.style.setProperty('--sh-bg-rgb', p.bg); r.style.setProperty('--sh-text', p.text); r.style.setProperty('--sh-hover-rgb', p.hover); r.style.setProperty('--sh-hover-op', p.hop);

        r.style.setProperty('--sh-opacity', 1 - (t.opacity != null ? t.opacity : 0));
        r.style.setProperty('--sh-blur', t.glass ? '12px' : '0px');
        r.style.setProperty('--sh-border', p.border);

        try {
          const lk = look;
          const KEYS = ['--tr-bg-rgb', '--tr-text', '--tr-border', '--tr-op', '--tr-blur'];
          if (lk.mode === 'dark' || lk.mode === 'light') {
            const tp = P[lk.mode] || P.dark;
            r.style.setProperty('--tr-bg-rgb', tp.bg); r.style.setProperty('--tr-text', tp.text); r.style.setProperty('--tr-border', tp.border);
            r.style.setProperty('--tr-op', 1 - (lk.opacity != null ? lk.opacity : 0));
            r.style.setProperty('--tr-blur', lk.glass ? '12px' : '0px');
          } else { KEYS.forEach(function (k) { try { r.style.removeProperty(k); } catch (e) {} }); }
        } catch (e) {}
      }
      function engineRowsHtml() {
        const sorted = [...engines].sort((a, b) => (a.order || 0) - (b.order || 0));
        if (!sorted.length) return '<div class="zkss-empty">暂无引擎，点「＋ 添加」或「恢复默认」</div>';
        return sorted.map((e, i, arr) => {
          return '<div class="zkss-erow" data-id="' + e.id + '">'
            + '<div class="zkss-eenable"><div class="zkss-sw ' + (e.enabled ? 'on' : '') + '"><i></i></div></div>'
            + '<div class="zkss-ename"><input class="zkss-n" value="' + escAttr(e.name) + '" placeholder="名称"></div>'
            + '<div class="zkss-eurl"><input class="zkss-u" value="' + escAttr(e.url) + '" placeholder="https://...{keyword}（留空=复制）"></div>'
            + '<div class="zkss-eicon"><input class="zkss-ico" value="' + escAttr(e.icon) + '" placeholder="图标名/SVG/图片"><span class="zkss-ico-prev">' + ssRenderIcon(e.icon) + '</span>'
            + '<div class="zkss-ico-acts"><button class="zkss-fav" title="按搜索地址自动取该站图标（favicon.ico）并本地化">取图标</button><button class="zkss-localize" title="把图标图片下载并缩放为 32px PNG 内联，之后不再依赖网络">本地化</button></div></div>'
            + '<div class="zkss-eops"><button class="zkss-up" ' + ((i === 0) ? 'disabled' : '') + '>↑</button><button class="zkss-dn" ' + ((i >= arr.length - 1) ? 'disabled' : '') + '>↓</button><button class="zkss-del">删除</button></div>'
            + '</div>';
        }).join('');
      }

      root.innerHTML = ''
        + '<div class="zk-set-group">'
        +   '<div class="zk-set-group-title"><svg class="zk-set-gicon" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/></svg> 搜索引擎管理<span class="zkss-hint-inline">选中文字弹条中显示的引擎</span></div>'
        +   '<div class="zkss-actions"><button class="zkss-btn zkss-add">＋ 添加搜索</button><button class="zkss-btn zkss-reset">恢复默认</button></div>'
        +   '<div class="zkss-etable"><div class="zkss-ehead"><div>启用</div><div>名称</div><div>搜索地址（{keyword}=选中文字）</div><div>图标</div><div>排序/操作</div></div>'
        +     '<div class="zkss-elist">' + engineRowsHtml() + '</div></div>'
        +   '<div class="zk-set-row-desc zkss-note">图标填写：留空=默认复制图标；图标名=内置 link/copy/baidu/google/bing/bilibili/youtube/weibo/wiki/translate/xiaohongshu；或粘贴 &lt;svg&gt; 代码 / 图片网址。<br>大多数网站可直接用根路径 favicon：<code>https://域名/favicon.ico</code>（如 <code>https://zhihu.com/favicon.ico</code>）。点「取图标」会按搜索地址自动拼接并下载本地化；点「本地化」可把任意图片网址（ico/jpg/png）抓取并缩放为 32px PNG 内联存储，<b>之后完全不依赖网络</b>。<br>URL 中 <code>{keyword}</code> 自动替换为选中文字（已编码）。</div>'
        + '</div>'
        + '<div class="zk-set-group">'
        +   '<div class="zk-set-group-title"><svg class="zk-set-gicon" viewBox="0 0 24 24"><path d="M9.06 11.9l8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08"/><path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z"/></svg> 外观</div>'
        +   '<div class="zkss-pv" id="zkss-pv">'
        +     '<div class="zkss-pv-stage">'
        +       '<div class="zkss-pv-row"><span class="zkss-pv-tag">划词工具条</span>'
        +         '<div class="zkss-pv-cell">'
        +           '<div class="zkss-pv-under">这行网页正文透过工具条可见 · 透明度越高越透</div>'
        +           '<div class="zkss-pv-bar"><span>百度</span><span>Google</span><span>必应</span><span class="zkss-pv-more">⋯</span></div>'
        +         '</div>'
        +       '</div>'
        +       '<div class="zkss-pv-row"><span class="zkss-pv-tag">翻译面板</span>'
        +         '<div class="zkss-pv-cell">'
        +           '<div class="zkss-pv-under">这段正文的可见程度 = 翻译面板的透明度，调高就能看穿</div>'
        +           '<div class="zkss-pv-trans"><b>划词翻译</b><i>这是一段示例译文，用来观察字号与对比度。</i></div>'
        +         '</div>'
        +       '</div>'
        +     '</div>'
        +     '<div class="zkss-pv-meta"><span class="zkss-pv-sum">—</span><span class="zkss-pv-cap">实时预览 · 改任意一项立刻生效</span></div>'
        +   '</div>'
        +   '<div class="zkss-subline">划词工具条</div>'
        +   '<div class="zkss-field"><label>主题<span class="zk-set-help" data-help="selTheme">?</span></label><select class="zkss-mode">'
        +     '<option value="dark"' + (theme.mode === 'dark' ? NC_SEL : '') + '>深色</option>'
        +     '<option value="light"' + (theme.mode === 'light' ? NC_SEL : '') + '>浅色</option>'
        +     '<option value="auto"' + (theme.mode === 'auto' ? NC_SEL : '') + '>跟随系统</option>'
        +     '<option value="time"' + (theme.mode === 'time' ? NC_SEL : '') + '>跟随时间</option>'
        +   '</select></div>'
        +   '<div class="zkss-field"><label>透明度<span class="zk-set-help" data-help="selOpacity">?</span> <span class="zkss-val">' + ncAlphaToTrans(theme.opacity) + '%</span></label><input type="range" class="zkss-opacity" min="0" max="100" step="1" value="' + ncAlphaToTrans(theme.opacity) + '"></div>'
        +   '<div class="zkss-field zkss-inline"><label>毛玻璃效果<span class="zk-set-help" data-help="selGlass">?</span></label><div class="zkss-sw ' + (theme.glass ? 'on' : '') + '" id="zkss-glass"><i></i></div><span class="zkss-tip">低端设备可能卡顿</span></div>'
        +   '<div class="zkss-subline">翻译面板外观（可与工具栏不同）</div>'
        +   '<div class="zkss-field"><label>主题</label><select class="zkss-trmode">'
        +     '<option value="follow"' + (look.mode === 'follow' ? NC_SEL : '') + '>跟随工具栏</option>'
        +     '<option value="dark"' + (look.mode === 'dark' ? NC_SEL : '') + '>固定深色</option>'
        +     '<option value="light"' + (look.mode === 'light' ? NC_SEL : '') + '>固定浅色</option>'
        +   '</select></div>'
        +   '<div class="zkss-field"><label>透明度 <span class="zkss-trval">' + ncAlphaToTrans(look.opacity) + '%</span></label><input type="range" class="zkss-tropacity" min="0" max="100" step="1" value="' + ncAlphaToTrans(look.opacity) + '"></div>'
        +   '<div class="zkss-field zkss-inline"><label>毛玻璃效果</label><div class="zkss-sw ' + (look.glass ? 'on' : '') + '" id="zkss-trglass"><i></i></div><span class="zkss-tip zkss-trfollow">选「跟随工具栏」时，以下两项随工具栏走</span></div>'
        + '</div>'
        + '<div class="zk-set-group">'
        +   '<div class="zk-set-group-title"><svg class="zk-set-gicon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg> 划词翻译设置</div>'
        +   '<div class="zkss-field"><label>翻译引擎<span class="zk-set-help" data-help="selTransEngine">?</span></label><select class="zkss-trengine">'
        +     '<option value="iciba"' + (tr.engine === 'iciba' ? NC_SEL : '') + '>iciba 词典（免费免密钥，推荐）</option>'
        +     '<option value="mymemory"' + (tr.engine === 'mymemory' ? NC_SEL : '') + '>MyMemory 翻译（免费免密钥，国内可达）</option>'
        +     '<option value="google"' + (tr.engine === 'google' ? NC_SEL : '') + '>Google 翻译（免费免密钥，海外推荐）</option>'
        +     '<option value="deepl"' + (tr.engine === 'deepl' ? NC_SEL : '') + '>DeepL（需密钥）</option>'
        +     '<option value="baidu"' + (tr.engine === 'baidu' ? NC_SEL : '') + '>百度翻译（需 AppID+密钥）</option>'
        +     '<option value="custom"' + (tr.engine === 'custom' ? NC_SEL : '') + '>自定义 API</option>'
        +   '</select></div>'
        +   '<div class="zkss-field zkss-inline"><label>自动翻译<span class="zk-set-help" data-help="selTransAuto">?</span></label><div class="zkss-sw ' + (tr.auto ? 'on' : '') + '" id="zkss-auto"><i></i></div></div>'
        +   '<div class="zkss-field"><label>目标语言（关闭自动目标时生效）<span class="zk-set-help" data-help="selTransTarget">?</span></label><select class="zkss-trtarget">'
        +     '<option value="zh"' + (tr.target === 'zh' ? NC_SEL : '') + '>中文</option>'
        +     '<option value="en"' + (tr.target === 'en' ? NC_SEL : '') + '>英文</option>'
        +     '<option value="ja"' + (tr.target === 'ja' ? NC_SEL : '') + '>日文</option>'
        +     '<option value="ko"' + (tr.target === 'ko' ? NC_SEL : '') + '>韩文</option>'
        +     '<option value="fr"' + (tr.target === 'fr' ? NC_SEL : '') + '>法文</option>'
        +   '</select></div>'
        +   '<div class="zkss-field zkss-inline"><label>自动目标语言<span class="zk-set-help" data-help="selForceAutoTarget">?</span></label><div class="zkss-sw ' + (tr.forceAutoTarget !== false ? 'on' : '') + '" id="zkss-forceauto"><i></i></div><span class="zkss-tip">中→英/英→中 自动判断</span></div>'
        +   '<div class="zkss-keys" id="zkss-keys">' + trKeysHtml(tr) + '</div>'
        +   '<div class="zkss-field"><label>CORS 代理前缀（可选，兜底）<span class="zk-set-help" data-help="selProxy">?</span></label><input type="text" class="zkss-proxy" value="' + escAttr(tr.proxyUrl || '') + '" placeholder="留空即可"></div>'
        +   '<div class="zk-set-row-desc zkss-note">引擎说明：iciba 免费免密钥，单词给音标/发音/释义，句子自动翻译；Google 免费；DeepL 句子质量最高（需密钥）；百度翻译中英互译好（需 AppID+密钥）；自定义支持 <code>{q}</code> <code>{tl}</code> <code>{key}</code> 占位符。</div>'
        + '</div>';

      const elist = root.querySelector('.zkss-elist');
      function rerenderElist() { elist.innerHTML = engineRowsHtml(); try { tTree(elist); } catch (e) {} }
      function move(id, dir) {
        const sorted = [...engines].sort((a, b) => (a.order || 0) - (b.order || 0));
        const i = sorted.findIndex(x => x.id === id); if (i < 0) return;
        const j = i + dir; if (j < 0 || j >= sorted.length) return;
        const o = sorted[i].order; sorted[i].order = sorted[j].order; sorted[j].order = o;
        persist(); rerenderElist();
      }
      elist.addEventListener('click', e => {
        const row = e.target.closest('.zkss-erow'); if (!row) return;
        const id = row.dataset.id; const engine = engines.find(x => x.id === id); if (!engine) return;
        if (e.target.classList.contains('zkss-sw')) { engine.enabled = !engine.enabled; persist(); rerenderElist(); }
        else if (e.target.classList.contains('zkss-up')) move(id, -1);
        else if (e.target.classList.contains('zkss-dn')) move(id, 1);
        else if (e.target.classList.contains('zkss-del')) { (async () => { if (await zkConfirm('删除「' + engine.name + '」？此操作不可撤销。', { title: '删除搜索引擎', okText: '确定删除', danger: true })) { engines = engines.filter(x => x.id !== id); cfg.selSearchEngines = engines; persist(); rerenderElist(); } })(); }
        else if (e.target.classList.contains('zkss-localize') || e.target.classList.contains('zkss-fav')) doLocalizeIcon(row, engine, e.target.classList.contains('zkss-fav'));
      });
      function doLocalizeIcon(row, engine, fromFav) {
        let url = (engine.icon || '').trim();
        if (fromFav || !/^https?:\/\//i.test(url)) {
          const m = /https?:\/\/([^\/\s?#]+)/i.exec(engine.url || '');
          if (!m) { toast('请先填写搜索地址或图标图片网址'); return; }
          url = 'https://' + m[1] + '/favicon.ico';
        }
        toast('正在获取并本地化图标…');
        const btn = row.querySelector('.zkss-localize');
        if (btn) btn.disabled = true;
        localizeIcon(url).then(res => {
          if (btn) btn.disabled = false;
          const icoInput = row.querySelector('.zkss-ico');
          const prev = row.querySelector('.zkss-ico-prev');
          if (res.ok) {
            engine.icon = res.data;
            if (icoInput) icoInput.value = res.data;
            if (prev) prev.innerHTML = ssRenderIcon(res.data);
            persist();
            toast('图标已本地化（32px PNG 内联）');
          } else {

            engine.icon = url;
            if (icoInput) icoInput.value = url;
            if (prev) prev.innerHTML = ssRenderIcon(url);
            persist();
            toast('无法本地化（' + res.reason + '），已保留图片网址');
          }
        });
      }
      elist.addEventListener('input', e => {
        const row = e.target.closest('.zkss-erow'); if (!row) return;
        const id = row.dataset.id; const engine = engines.find(x => x.id === id); if (!engine) return;
        if (e.target.classList.contains('zkss-n')) engine.name = e.target.value;
        else if (e.target.classList.contains('zkss-u')) engine.url = e.target.value;
        else if (e.target.classList.contains('zkss-ico')) { engine.icon = e.target.value; row.querySelector('.zkss-ico-prev').innerHTML = ssRenderIcon(e.target.value); }
        persistLater();
      });
      root.querySelector('.zkss-add').onclick = () => {
        const maxOrder = engines.reduce((m, x) => Math.max(m, Number(x.order) || 0), 0);
        engines.push({ id: 'c' + Date.now(), name: '', icon: '', url: '', enabled: true, order: maxOrder + 1 });
        cfg.selSearchEngines = engines; persist(); rerenderElist();
        const rows = elist.querySelectorAll('.zkss-erow'); const last = rows[rows.length - 1];
        if (last) {

          try { last.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
          const inp = last.querySelector('.zkss-n'); if (inp) inp.focus();
        }
      };
      root.querySelector('.zkss-reset').onclick = async () => {
        if (await zkConfirm('恢复默认搜索引擎？当前自定义将被覆盖', { title: '恢复默认引擎', okText: '确定恢复', danger: true })) { engines = JSON.parse(JSON.stringify(DEFAULT_SEL_ENGINES)); cfg.selSearchEngines = engines; persist(); rerenderElist(); toast('已恢复默认引擎'); }
      };

      root.querySelector('.zkss-mode').onchange = function () { theme.mode = this.value; persist(); applyThemeLive(theme); pvRender(); };
      root.querySelector('.zkss-opacity').oninput = function () {
        const tr = parseFloat(this.value);
        theme.opacity = ncTransToAlpha(tr);
        root.querySelector('.zkss-val').textContent = Math.round(tr) + '%';
        persist(); applyThemeLive(theme); syncTrFollow(); pvRender();
      };
      root.querySelector('#zkss-glass').onclick = function () { theme.glass = !theme.glass; this.classList.toggle('on', theme.glass); persist(); applyThemeLive(theme); syncTrFollow(); pvRender(); };

      function pvResolve(mode) {
        if (mode === 'auto') return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        if (mode === 'time') return ncThemeByTime();
        return mode === 'light' ? 'light' : 'dark';
      }

      const PV_PALETTE = { dark: { bg: '42,42,46', text: '#fff', bd: 'rgba(255,255,255,.26)' }, light: { bg: '255,255,255', text: '#333', bd: 'rgba(0,0,0,.10)' } };

      function pvRender() {
        const bm = pvResolve(theme.mode || 'dark');
        const bp = PV_PALETTE[bm] || PV_PALETTE.dark;
        const bOp = 1 - (theme.opacity != null ? theme.opacity : 0);
        const bar = root.querySelector('.zkss-pv-bar');
        if (bar) {
          bar.style.background = 'rgba(' + bp.bg + ',' + bOp + ')';
          bar.style.color = bp.text;
          bar.style.borderColor = bp.bd;
          bar.style.backdropFilter = 'blur(' + (theme.glass ? '6px' : '0px') + ')';
          bar.style.webkitBackdropFilter = bar.style.backdropFilter;
        }

        const follow = look.mode === 'follow';
        const tm = follow ? bm : pvResolve(look.mode);
        const tp = PV_PALETTE[tm] || PV_PALETTE.dark;
        const tOp = follow ? bOp : (1 - (look.opacity != null ? look.opacity : 0));
        const tGlass = follow ? !!theme.glass : !!look.glass;
        const trEl = root.querySelector('.zkss-pv-trans');
        if (trEl) {
          trEl.style.background = 'rgba(' + tp.bg + ',' + tOp + ')';
          trEl.style.color = tp.text;
          trEl.style.borderColor = tp.bd;
          trEl.style.backdropFilter = 'blur(' + (tGlass ? '6px' : '0px') + ')';
          trEl.style.webkitBackdropFilter = trEl.style.backdropFilter;
        }

        const sum = root.querySelector('.zkss-pv-sum');
        if (sum) {
          const name = function (m) { return m === 'dark' ? '深色' : m === 'light' ? '浅色' : (m === 'auto' ? '跟随系统' : m === 'time' ? '跟随时间' : m); };
          sum.textContent = '工具条：' + name(bm) + ' · 透明度 ' + ncAlphaToTrans(bOp) + '% · 毛玻璃' + (theme.glass ? '开' : '关')
            + '　|　翻译面板：' + (follow ? '跟随' : name(look.mode)) + ' · 透明度 ' + ncAlphaToTrans(tOp) + '% · 毛玻璃' + (tGlass ? '开' : '关');
        }
        const stage = root.querySelector('.zkss-pv-stage');
        if (stage && pvRender._last !== sumKey(bm, bOp, theme.glass, tm, tOp, tGlass)) {
          pvRender._last = sumKey(bm, bOp, theme.glass, tm, tOp, tGlass);
          if (pvRender._ready) {
            stage.classList.remove('pv-flash');
            void stage.offsetWidth;
            stage.classList.add('pv-flash');
          }
          pvRender._ready = true;
        }
      }
      function sumKey(a, b, c, d, e, f) { return [a, b, c, d, e, f].join('|'); }

      function syncTrFollow() {
        const follow = look.mode === 'follow';
        const opEl = root.querySelector('.zkss-tropacity');
        const tv = root.querySelector('.zkss-trval');
        const gEl = root.querySelector('#zkss-trglass');
        const lock = function (el) {
          if (!el) return;
          el.style.opacity = follow ? '.45' : '';
          el.style.pointerEvents = follow ? 'none' : '';
          if ('disabled' in el) { try { el.disabled = follow; } catch (e) {} }
        };
        if (follow) {

          if (opEl) opEl.value = String(ncAlphaToTrans(theme.opacity));
          if (tv) tv.textContent = ncAlphaToTrans(theme.opacity) + '%';
          if (gEl) gEl.classList.toggle('on', !!theme.glass);
        } else {
          if (opEl) opEl.value = String(ncAlphaToTrans(look.opacity));
          if (tv) tv.textContent = ncAlphaToTrans(look.opacity) + '%';
          if (gEl) gEl.classList.toggle('on', !!look.glass);
        }
        lock(opEl); lock(gEl);
        const tip = root.querySelector('.zkss-trfollow');
        if (tip) tip.textContent = follow
          ? '跟随中：与工具栏一致，选「固定深/浅」后才可单独调'
          : '已独立：与工具栏各自设置';
      }
      const trModeSel = root.querySelector('.zkss-trmode');
      if (trModeSel) trModeSel.onchange = function () { look.mode = this.value; persist(); applyThemeLive(theme); syncTrFollow(); pvRender(); };
      const trOp = root.querySelector('.zkss-tropacity');
      if (trOp) trOp.oninput = function () {
        const tr = parseFloat(this.value);
        look.opacity = ncTransToAlpha(tr);
        persist(); applyThemeLive(theme); syncTrFollow(); pvRender();
      };
      const trGlass = root.querySelector('#zkss-trglass');
      if (trGlass) trGlass.onclick = function () {
        look.glass = !look.glass; this.classList.toggle('on', look.glass);
        persist(); applyThemeLive(theme); syncTrFollow(); pvRender();
      };

      _refreshSelLookUI = function () {
        try {

          const sel = root.querySelector('.zkss-mode');
          if (sel) {
            sel.value = theme.mode || 'dark';
            const sw = sel.closest('.zk-sel');
            if (sw && typeof sw._ncSync === 'function') { try { sw._ncSync(); } catch (e) {} }
          }
          const tm = root.querySelector('.zkss-trmode');
          if (tm) {
            tm.value = look.mode || 'follow';
            const tw = tm.closest('.zk-sel');
            if (tw && typeof tw._ncSync === 'function') { try { tw._ncSync(); } catch (e) {} }
          }
          const val = root.querySelector('.zkss-val');
          if (val) val.textContent = ncAlphaToTrans(theme.opacity) + '%';
          const g = root.querySelector('#zkss-glass');
          if (g) g.classList.toggle('on', !!theme.glass);
          const tv = root.querySelector('.zkss-trval');
          if (tv) tv.textContent = ncAlphaToTrans(look.opacity) + '%';
          const tg = root.querySelector('#zkss-trglass');
          if (tg) tg.classList.toggle('on', !!look.glass);
          syncTrFollow();
          pvRender();
        } catch (e) {}
      };
      syncTrFollow();
      pvRender();
      const keysDiv = root.querySelector('#zkss-keys');
      function bindKeys(div) { div.querySelectorAll('input').forEach(inp => { inp.onchange = function () { if (inp.classList.contains('zkss-deepl')) tr.deeplKey = inp.value; else if (inp.classList.contains('zkss-bid')) tr.baiduId = inp.value; else if (inp.classList.contains('zkss-bkey')) tr.baiduKey = inp.value; else if (inp.classList.contains('zkss-curl')) tr.customUrl = inp.value; else if (inp.classList.contains('zkss-ckey')) tr.customKey = inp.value; persist(); }; }); }
      root.querySelector('.zkss-trengine').onchange = function () { tr.engine = this.value; persist(); keysDiv.innerHTML = trKeysHtml(tr); bindKeys(keysDiv); };
      root.querySelector('#zkss-auto').onclick = function () { tr.auto = !tr.auto; this.classList.toggle('on', tr.auto); persist(); };
      root.querySelector('.zkss-trtarget').onchange = function () { tr.target = this.value; persist(); };
      root.querySelector('#zkss-forceauto').onclick = function () { tr.forceAutoTarget = !this.classList.contains('on'); this.classList.toggle('on', tr.forceAutoTarget); persist(); };
      root.querySelector('.zkss-proxy').onchange = function () { tr.proxyUrl = this.value.trim(); persist(); };
      bindKeys(keysDiv);
    }

    function escListVal(s) {
      return String(s == null ? '' : s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    function renderList(listKey) {
      const container = sr.querySelector(`.zk-set-list[data-list="${listKey}"] .zk-set-items`);
      if (!container) return;
      const arr = cfg[listKey] || [];
      if (!arr.length) {
        container.innerHTML = '<div class="zk-set-list-empty">（暂无条目）</div>';
        try { tTree(container); } catch (e) {}
        return;
      }
      container.innerHTML = arr.map((val, idx) =>
        `<div class="zk-set-list-item" data-idx="${idx}">` +
          `<span class="zk-set-list-val">${escListVal(val)}</span>` +
          `<span class="zk-set-list-ops">` +
            `<button type="button" class="zk-set-list-btn" data-act="edit" title="编辑">编辑</button>` +
            `<button type="button" class="zk-set-list-btn" data-act="up" title="上移">\u2191</button>` +
            `<button type="button" class="zk-set-list-btn" data-act="down" title="下移">\u2193</button>` +
            `<button type="button" class="zk-set-list-btn danger" data-act="del" title="删除">删除</button>` +
          `</span>` +
        `</div>`
      ).join('');
      try { tTree(container); } catch (e) {}
      container.querySelectorAll('.zk-set-list-btn').forEach(btn => {
        btn.addEventListener('click', async () => {
          try {
            const item = btn.closest('.zk-set-list-item');
            if (!item) return;
            const idx = parseInt(item.getAttribute('data-idx'));
            const act = btn.getAttribute('data-act');
            const list = cfg[listKey] || [];

            if (!Number.isInteger(idx) || idx < 0 || idx >= list.length) {
              toast('数据已过期，请重新打开设置面板', 'err');
              return;
            }
            if (act === 'del') {
              if (!(await zkConfirm('确定删除「' + list[idx] + '」？删除后 5 秒内可撤销。', { title: '删除条目', okText: '确定删除', danger: true }))) return;
              const removed = list[idx];

              const modeBeforeDel = listKey === 'siteScopeList' ? (cfg.baidu && cfg.baidu.siteScopeMode) : null;
              list.splice(idx, 1);
              if (listKey === 'siteScopeList' && list.length === 0 && modeBeforeDel === 'except') cfg.baidu.siteScopeMode = 'all';
              setConfig(cfg); renderList(listKey);
              zkToast('已删除「' + removed + '」', { type: 'ok', action: { label: '撤销', fn: () => {
                const cur = cfg[listKey] || [];
                if (cur.indexOf(removed) !== -1) return;
                cur.splice(Math.min(idx, cur.length), 0, removed);
                if (listKey === 'siteScopeList' && modeBeforeDel === 'except') cfg.baidu.siteScopeMode = 'except';
                setConfig(cfg); renderList(listKey); toast('已恢复「' + removed + '」', 'ok');
              } } });
            } else if (act === 'up' && idx > 0) {
              const t = list[idx]; list[idx] = list[idx - 1]; list[idx - 1] = t;
              setConfig(cfg); renderList(listKey);
            } else if (act === 'down' && idx < list.length - 1) {
              const t = list[idx]; list[idx] = list[idx + 1]; list[idx + 1] = t;
              setConfig(cfg); renderList(listKey);
            } else if (act === 'edit') {
              startListEdit(item, idx, list[idx], listKey);
            }
          } catch (e) {
            console.error('[NetClean] 列表操作失败:', e);
            toast('操作失败：' + ((e && e.message) || e), 'err');
          }
        });
      });
    }

    function startListEdit(item, idx, oldVal, listKey) {
      if (!item || item.classList.contains('editing')) return;
      item.classList.add('editing');
      const valEl = item.querySelector('.zk-set-list-val');
      const ops = item.querySelector('.zk-set-list-ops');
      const input = document.createElement('input');
      input.type = 'text'; input.className = 'zk-set-list-edit'; input.value = oldVal;
      valEl.replaceWith(input);
      const saveBtn = document.createElement('button');
      saveBtn.type = 'button'; saveBtn.className = 'zk-set-list-btn ok'; saveBtn.textContent = '保存';
      ops.insertBefore(saveBtn, ops.firstChild);
      input.focus(); input.select();
      let finished = false;

      const commit = () => {
        const v = input.value.trim();
        if (!v || v === oldVal) return false;
        const list = cfg[listKey] || [];
        const dup = list.indexOf(v);
        if (dup >= 0 && dup !== idx) { toast('已存在相同条目', 'warn'); return false; }
        list[idx] = v; oldVal = v;
        setConfig(cfg);
        return true;
      };
      const finish = (save) => {
        if (finished) return; finished = true;
        const changed = save ? commit() : false;
        renderList(listKey);
        if (changed) toast('已保存', 'ok');
      };
      saveBtn.addEventListener('click', () => finish(true));
      input.addEventListener('keydown', e => {
        if (e.key === 'Enter') { e.preventDefault(); finish(true); }
        else if (e.key === 'Escape') { e.preventDefault(); finish(false); }
      });
      let blurTimer = null;
      input.addEventListener('blur', () => {
        if (blurTimer) { clearTimeout(blurTimer); }
        blurTimer = setTimeout(() => { blurTimer = null; commit(); }, 150);
      });
    }

    ['pingbiurl', 'pingbikw', 'siteScopeList', 'captchaWhitelist', 'captchaBlacklist'].forEach(renderList);

    const blBox = sr.querySelector('.zk-set-list[data-list="siteScopeList"]');
    if (blBox) {

      const actScope = blBox.closest('.zk-set-group') || blBox.parentElement || blBox;
      actScope.querySelectorAll('.zk-set-list-action-btn').forEach(btn => {
        btn.addEventListener('click', async () => {
          const act = btn.getAttribute('data-action');
          if (act === 'import-preset') {
            const cur = cfg.siteScopeList || [];
            const add = SCRIPT_BLACKLIST_PRESET.filter(d => cur.indexOf(d) === -1);
            if (!add.length) { toast('预设敏感站点已全部在名单中', 'warn'); return; }
            const modeWas = ncSiteScopeMode();
            if (!(await zkConfirm('将导入 ' + add.length + ' 个预设敏感站点（银行/支付/政务/邮箱等），\n并把「生效范围」模式设为「名单内不生效」：这些站点会整站暂停脚本。\n'
              + (modeWas === 'only' ? '\n⚠ 当前模式是「仅名单内生效」，导入后会被替换 —— 名单内站点由「运行」变为「暂停」。\n' : '')
              + '\n继续？', { title: '导入预设站点', okText: '确定导入' }))) return;
            const merged = Array.from(new Set([...SCRIPT_BLACKLIST_PRESET, ...cur])).slice(0, 999);
            cfg.siteScopeList = merged;
            cfg.baidu.siteScopeMode = 'except';
            setConfig(cfg); renderList('siteScopeList');
            toast('已导入 ' + add.length + ' 个，共 ' + merged.length + ' 个；「生效范围」已设为「名单内不生效」（刷新页面后生效）');
          } else if (act === 'clear') {
            const n = (cfg.siteScopeList || []).length;
            if (!n) { toast('名单已经是空的', 'warn'); return; }
            if (!(await zkConfirm('确定清空「生效范围」名单（' + n + ' 条）？\n清空后这些站点的运行状态取决于当前模式（5 秒内可撤销）。继续？', { title: '清空名单', okText: '确定清空', danger: true }))) return;
            const backup = (cfg.siteScopeList || []).slice();
            const modeBackup = cfg.baidu.siteScopeMode;
            cfg.siteScopeList = [];
            if (modeBackup === 'except') cfg.baidu.siteScopeMode = 'all';
            setConfig(cfg); renderList('siteScopeList');
            zkToast('已清空名单（' + backup.length + ' 条）', { type: 'ok', action: { label: '撤销', fn: () => {
              cfg.siteScopeList = backup; cfg.baidu.siteScopeMode = modeBackup;
              setConfig(cfg); renderList('siteScopeList');
              toast('已恢复 ' + backup.length + ' 条到名单', 'ok');
            } } });
          }
        });
      });
    }

    sr.querySelectorAll('.zk-set-add').forEach(addBox => {
      const listKey = addBox.parentElement.getAttribute('data-list');
      const input = addBox.querySelector('input');
      const btn = addBox.querySelector('button');
      const doAdd = async () => {
        const v = input.value.trim();
        if (!v) return;
        if (listKey === 'pingbikw' && v.length < 2) { toast('关键词至少2个字', 'err'); return; }

        const shortOk = (listKey === 'siteScopeList' || listKey === 'captchaWhitelist' || listKey === 'captchaBlacklist');
        if (listKey !== 'pingbikw' && !shortOk && v.length < 4) { toast('网址太短', 'err'); return; }
        if (shortOk && v.length < 4) {
          if (!(await zkConfirm('「' + v + '」太短：名单按「当前域名包含该字符串」匹配，过短的条目可能命中大量站点。确定添加？', { title: '过短条目确认', okText: '仍然添加', danger: true }))) return;
        }

        if (listKey === 'siteScopeList' && HOST && HOST.includes(v)) {
          const swOn = ncSiteScopeMode() === 'except';
          const tip = swOn
            ? '「' + v + '」会命中当前站点 ' + HOST + '，保存并刷新后脚本将在本站暂停。\n（仍可通过油猴菜单「🔍 本页为什么没净化？」一键解封）确定添加？'
            : '「' + v + '」会命中当前站点 ' + HOST + '。当前「生效范围」不是「名单内不生效」模式，添加后暂不生效；\n但一旦切到该模式，脚本将在本站暂停。（仍可通过油猴菜单「🔍 本页为什么没净化？」一键解封）确定添加？';
          if (!(await zkConfirm(tip, { title: '致命条目确认', okText: '确定添加', danger: true }))) return;
        }
        if (!cfg[listKey]) cfg[listKey] = [];
        cfg[listKey].unshift(v);
        cfg[listKey] = Array.from(new Set(cfg[listKey])).slice(0, 999);
        setConfig(cfg);
        input.value = '';
        renderList(listKey);
        toast('已添加：' + v);
      };
      btn.addEventListener('click', doAdd);
      input.addEventListener('keydown', e => { if (e.key === 'Enter') doAdd(); });
    });

    const IMP_DOMAIN_LISTS = ['siteScopeList', 'captchaWhitelist'];

    const IMP_HEADER_WORDS = ['url', 'urls', 'link', 'links', '网址', '链接', '域名', '站点', '网站',
      '关键词', '关键字', 'keyword', 'keywords', 'domain', 'domains', 'site', 'sites', 'host', 'hosts',
      'value', 'item', '条目', '备注', '说明'];
    const IMP_MAX = 999;

    function impNormDomain(v) {
      let s = String(v == null ? '' : v).trim().toLowerCase();
      if (!s) return '';
      s = s.replace(/^[a-z][a-z0-9+.-]*:\/\//, '').replace(/^\/\//, '');
      s = s.split(/[\/?#]/)[0];
      s = s.replace(/:\d+$/, '');
      s = s.split('@').pop();
      s = s.replace(/\*/g, '');
      s = s.replace(/^\.+|\.+$/g, '');
      s = s.replace(/^www\./, '');
      return /[a-z0-9]/.test(s) ? s : '';
    }

    function impParse(text, listKey) {
      const isDomain = IMP_DOMAIN_LISTS.indexOf(listKey) >= 0;
      const raw = String(text == null ? '' : text).replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
      const cellOf = l => l.split(/[,\t;，；]/).map(x => x.trim());
      const usable = [];
      raw.split('\n').forEach(l => {
        const t = l.trim();
        if (!t || t.charAt(0) === '#') return;
        usable.push({ line: t, cells: cellOf(t) });
      });
      const multi = usable.filter(u => u.cells.length >= 2).length;
      const tableMode = usable.length > 0 && (multi / usable.length) >= 0.6;
      const out = [];
      let normCount = 0, headerSkipped = 0;
      usable.forEach((u, i) => {
        let cells = u.cells;
        if (tableMode) {
          if (!headerSkipped && i < 3 && IMP_HEADER_WORDS.indexOf(String(cells[0] || '').toLowerCase()) >= 0) { headerSkipped++; return; }
          cells = [cells[0]];
        } else if (cells.length < 2 || /:\/\//.test(u.line)) {
          cells = [u.line];
        }
        cells.forEach(c => {
          let v = String(c == null ? '' : c).trim().replace(/^"(.*)"$/, '$1').replace(/^'(.*)'$/, '$1').trim();
          if (!v) return;
          if (isDomain) { const d = impNormDomain(v); if (!d) return; if (d !== v) normCount++; v = d; }
          if (out.indexOf(v) < 0) out.push(v);
        });
      });
      return { entries: out, normCount: normCount, headerSkipped: headerSkipped, tableMode: tableMode };
    }

    sr.querySelectorAll('.zk-set-list').forEach(listBox => {
      const listKey = listBox.getAttribute('data-list');
      const batchBtn = listBox.querySelector('.zk-set-add-batch');
      const panel = listBox.querySelector('.zk-set-import');
      if (!batchBtn || !panel) return;
      const ta = panel.querySelector('.zk-set-import-ta');
      const countEl = panel.querySelector('.zk-set-import-count');
      const typeHint = IMP_DOMAIN_LISTS.indexOf(listKey) >= 0
        ? '域名将自动归一化（https://www.a.com/x → a.com）'
        : (listKey === 'pingbikw' ? '关键词至少 2 个字；含空格的关键词请单独占一行' : '按原文保存，不改大小写');

      function refreshCount() {
        const res = impParse(ta.value, listKey);
        const cur = (cfg[listKey] || []).map(x => String(x).toLowerCase());
        if (!res.entries.length) { countEl.textContent = '粘贴内容或选择文件后，这里会显示可导入条数'; return; }
        const freshN = res.entries.filter(v => cur.indexOf(String(v).toLowerCase()) < 0).length;
        const extra = [];
        if (res.entries.length - freshN) extra.push((res.entries.length - freshN) + ' 条已在名单中');
        if (res.normCount) extra.push(res.normCount + ' 条已归一化');
        if (res.headerSkipped) extra.push('已跳过表头行');
        countEl.innerHTML = '已识别 <b>' + freshN + '</b> 条' + (extra.length ? '（' + extra.join('，') + '）' : '') + ' · ' + typeHint;
      }
      function closePanel() { panel.hidden = true; batchBtn.classList.remove('active'); }

      function feed(text) {
        const txt = String(text == null ? '' : text).replace(/\r\n?/g, '\n');
        if (!txt.trim()) return false;
        ta.value = (ta.value && !/\n$/.test(ta.value)) ? (ta.value + '\n' + txt) : ((ta.value || '') + txt);
        refreshCount();
        return true;
      }

      batchBtn.addEventListener('click', () => {
        if (panel.hidden) {
          panel.hidden = false; batchBtn.classList.add('active'); refreshCount();
          try { ta.focus(); } catch (e) {}
        } else closePanel();
      });
      ta.addEventListener('input', refreshCount);
      panel.querySelector('.zk-set-import-cancel').addEventListener('click', () => { ta.value = ''; refreshCount(); closePanel(); });

      const fileInput = panel.querySelector('.zk-set-import-file input');
      function readFile(f) {
        if (!f) return;
        if (f.size > 2 * 1024 * 1024) { toast('文件过大（>2MB），请拆分后再导入', 'err'); return; }
        const fr = new FileReader();
        fr.onload = () => {
          if (feed(fr.result)) toast('已载入文件：' + f.name + '，请核对后点「导入」', 'ok');
          else toast('文件内容为空', 'warn');
        };
        fr.onerror = () => toast('文件读取失败，请另存为 UTF-8 编码的 txt/csv 后重试', 'err');
        try { fr.readAsText(f, 'utf-8'); }
        catch (e) { toast('浏览器无法读取该文件', 'err'); }
      }
      if (fileInput) {
        fileInput.addEventListener('change', () => { const f = fileInput.files && fileInput.files[0]; if (f) readFile(f); fileInput.value = ''; });
      }
      ta.addEventListener('dragover', e => { if (e.dataTransfer && e.dataTransfer.types && e.dataTransfer.types.indexOf('Files') >= 0) { e.preventDefault(); ta.style.borderColor = '#1677ff'; } });
      ta.addEventListener('dragleave', () => { ta.style.borderColor = ''; });
      ta.addEventListener('drop', e => {
        const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        ta.style.borderColor = '';
        if (!f) return;
        e.preventDefault(); readFile(f);
      });

      const clipBtn = panel.querySelector('[data-imp="clip"]');
      if (clipBtn) clipBtn.addEventListener('click', async () => {
        try {
          if (!navigator.clipboard || !navigator.clipboard.readText) throw new Error('unsupported');
          const txt = await navigator.clipboard.readText();
          if (!feed(txt)) { toast('剪贴板里没有文本内容', 'warn'); return; }
          toast('已从剪贴板粘贴，请核对后点「导入」', 'ok');
        } catch (e) {
          toast('浏览器未允许读取剪贴板，请在框内直接 Ctrl+V 粘贴', 'warn');
          try { ta.focus(); } catch (e2) {}
        }
      });

      panel.querySelector('.zk-set-import-go').addEventListener('click', async () => {
        const res = impParse(ta.value, listKey);
        if (!res.entries.length) { toast('没有识别到可导入的条目', 'warn'); return; }
        const old = (cfg[listKey] || []).slice();
        const oldLower = old.map(x => String(x).toLowerCase());
        const fresh = []; let dupN = 0;
        res.entries.forEach(v => {
          if (oldLower.indexOf(String(v).toLowerCase()) >= 0) { dupN++; return; }
          if (fresh.indexOf(v) < 0) fresh.push(v);
        });

        if (!fresh.length) { toast('这 ' + dupN + ' 条都已在名单中，无需重复导入', 'warn'); return; }

        let ignoredKw = 0, pool = fresh;
        if (listKey === 'pingbikw') {
          pool = fresh.filter(v => v.length >= 2);
          ignoredKw = fresh.length - pool.length;
        }

        if (listKey !== 'pingbikw') {
          const shortOnes = pool.filter(v => v.length < 4);
          if (shortOnes.length) {
            const rest = pool.length - shortOnes.length;
            const yes = await zkConfirm('其中 ' + shortOnes.length + ' 条过短，例如：\n'
              + shortOnes.slice(0, 6).map(v => '· ' + v).join('\n')
              + (shortOnes.length > 6 ? '\n· …（其余 ' + (shortOnes.length - 6) + ' 条）' : '')
              + '\n\n名单按「包含该字符串」匹配，条目过短可能命中大量站点。\n'
              + '「一并导入」= 全部导入；「跳过它们」= 只导入其余 ' + rest + ' 条。',
              { title: '过短条目确认', okText: '一并导入', cancelText: '跳过它们', danger: true });
            if (!yes) pool = pool.filter(v => v.length >= 4);
          }
        }
        if (!pool.length) { toast('已跳过全部条目，名单未改动', 'warn'); return; }

        if (listKey === 'siteScopeList') {
          const selfHits = pool.filter(v => HOST && HOST.indexOf(v.toLowerCase()) !== -1);
          if (selfHits.length) {
            const swOn = ncSiteScopeMode() === 'except';
            const head = selfHits.length === 1
              ? ('「' + selfHits[0] + '」')
              : (selfHits.length + ' 条（如「' + selfHits.slice(0, 3).join('」「') + '」）');
            const tip = head + '会命中当前站点 ' + HOST + '，'
              + (swOn ? '保存并刷新后脚本将在本站暂停。'
                      : '当前「生效范围」不是「名单内不生效」模式，暂不生效；但一旦切到该模式，脚本将在本站暂停。')
              + '\n（仍可通过油猴菜单「🔍 本页为什么没净化？」一键解封）\n\n确定继续导入？';
            if (!(await zkConfirm(tip, { title: '致命条目确认', okText: '确定导入', danger: true }))) return;
          }
        }

        const merged = pool.concat(old);
        const overflow = merged.length > IMP_MAX ? (merged.length - IMP_MAX) : 0;
        cfg[listKey] = merged.slice(0, IMP_MAX);
        setConfig(cfg);
        renderList(listKey);
        ta.value = ''; refreshCount(); closePanel();
        const parts = ['已导入 ' + pool.length + ' 条（名单共 ' + cfg[listKey].length + ' 条）'];
        if (dupN) parts.push('跳过重复 ' + dupN + ' 条');
        if (ignoredKw) parts.push('忽略过短关键词 ' + ignoredKw + ' 条');
        if (overflow) parts.push('超出上限 ' + IMP_MAX + ' 条，已截断 ' + overflow + ' 条');
        if (listKey === 'siteScopeList' && ncSiteScopeMode() !== 'except') parts.push('尚未生效：需把上方「生效范围」切为「名单内不生效」');
        zkToast(parts.join('；'), { type: 'ok', dur: 4600, action: { label: '撤销', fn: () => {
          cfg[listKey] = old; setConfig(cfg); renderList(listKey);
          toast('已撤销本次导入（' + pool.length + ' 条）', 'ok');
        } } });
      });
    });

    const toTopBtn = sr.querySelector('#zk-set-to-top');
    const toTopBody = sr.querySelector('#zk-set-settings-body');
    function updateToTop() {
      if (!toTopBtn || !toTopBody) return;
      toTopBtn.classList.toggle('show', toTopBody.scrollTop > 240);
    }
    if (toTopBody) toTopBody.addEventListener('scroll', updateToTop, { passive: true });
    if (toTopBtn && toTopBody) toTopBtn.addEventListener('click', () => {
      let reduced = false;
      try { reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
      try {
        if (typeof toTopBody.scrollTo === 'function' && !reduced) toTopBody.scrollTo({ top: 0, behavior: 'smooth' });
        else toTopBody.scrollTop = 0;
      } catch (e) { toTopBody.scrollTop = 0; }
    });
    updateToTop();

    const cats = sr.querySelectorAll('.zk-set-cat');
    const sections = sr.querySelectorAll('.zk-set-section');

    const searchInput = sr.querySelector('#zk-set-search');
    const searchClear = sr.querySelector('#zk-set-search-clear');

    const NC_FILTER_ROWS = '.zk-set-row, .zkvd-row, .zk-about-li, .zk-set-list-item';
    function clearFilter() {
      searchInput.value = '';
      searchClear.classList.remove('show');
      sr.querySelectorAll(NC_FILTER_ROWS + ', .zk-set-group').forEach(el => el.style.removeProperty('display'));
      const note = sr.querySelector('#zk-set-search-note'); if (note) note.remove();

      const _rail = sr.querySelector('.zk-rec-rail'); if (_rail) _rail.style.removeProperty('display');
      updateToTop();
    }
    function applyFilter() {
      const q = (searchInput.value || '').trim().toLowerCase();
      searchClear.classList.toggle('show', !!searchInput.value);
      if (!q) { clearFilter(); const act = sr.querySelector('.zk-set-cat.active') || cats[0]; if (act) act.click(); return; }
      const _rail = sr.querySelector('.zk-rec-rail'); if (_rail) _rail.style.display = 'none';
      let total = 0;
      sections.forEach(s => {
        const rows = s.querySelectorAll(NC_FILTER_ROWS);
        let secVisible = 0;
        rows.forEach(r => {
          const hit = r.textContent.toLowerCase().indexOf(q) >= 0;
          r.style.display = hit ? '' : 'none';
          if (hit) secVisible++;
        });
        s.querySelectorAll('.zk-set-group').forEach(g => {
          const titleEl = g.querySelector('.zk-set-group-title-text') || g.querySelector('.zk-set-group-title');
          const titleHit = !!titleEl && titleEl.textContent.toLowerCase().indexOf(q) >= 0;

          const descEl = g.querySelector('.zk-set-list') ? g.querySelector('.zk-set-row-desc') : null;
          const descHit = !!descEl && descEl.textContent.toLowerCase().indexOf(q) >= 0;
          let vis = titleHit || descHit;
          g.querySelectorAll(NC_FILTER_ROWS).forEach(r => { if (r.style.display !== 'none') vis = true; });
          g.style.display = vis ? '' : 'none';
          if (titleHit) secVisible++;
        });
        if (secVisible) { s.classList.add('active'); total += secVisible; } else { s.classList.remove('active'); }
      });
      let note = sr.querySelector('#zk-set-search-note');
      if (!note) { note = document.createElement('div'); note.id = 'zk-set-search-note'; note.className = 'zk-set-search-note'; sr.querySelector('#zk-set-settings-body').prepend(note); }
      note.textContent = total ? ('匹配到 ' + total + ' 项，已展开相关分类') : '没有匹配的设置项';
      updateToTop();
    }
    searchInput.addEventListener('input', applyFilter);
    searchClear.addEventListener('click', () => { searchInput.value = ''; applyFilter(); searchInput.focus(); });
    cats.forEach(cat => {
      cat.addEventListener('click', (e) => {

        if (e && e.isTrusted) {
          const ic = cat.querySelector('.zk-ic');
          if (ic) {
            ic.classList.remove('zk-ic-click');
            void ic.offsetWidth;
            ic.classList.add('zk-ic-click');
            setTimeout(() => ic.classList.remove('zk-ic-click'), 700);
          }
        }
        clearFilter();
        cats.forEach(c => c.classList.remove('active'));
        sections.forEach(s => s.classList.remove('active'));
        cat.classList.add('active');

        try {
          const sb = sr.querySelector('#zk-set-settings-sidebar');
          if (sb && sb.scrollWidth > sb.clientWidth) {
            const left = cat.offsetLeft, right = left + cat.offsetWidth;
            if (left < sb.scrollLeft) sb.scrollLeft = Math.max(0, left - 8);
            else if (right > sb.scrollLeft + sb.clientWidth) sb.scrollLeft = right - sb.clientWidth + 8;
          }
        } catch (e) {}
        const catKey = cat.getAttribute('data-cat');
        const target = sr.querySelector(`.zk-set-section[data-section="${catKey}"]`);
        if (target) target.classList.add('active');

        if (catKey === 'about') {
          const aw = sr.querySelector('.zkss-root[data-zkss="about"]');
          if (aw && typeof aw._ncAwReset === 'function') { try { aw._ncAwReset(); } catch (e) {} }
        }
        sr.querySelector('#zk-set-settings-header h2').textContent = cat.textContent.trim();
        updateToTop();
      });
    });
    cats[0].click();

    (function enableCatDrag() {
      const sidebar = sr.querySelector('#zk-set-settings-sidebar');
      const bodyEl = sr.querySelector('#zk-set-settings-body');
      let dragEl = null;
      sr.querySelectorAll('.zk-set-cat').forEach(cat => {
        if (cat.dataset.cat === NC_PINNED_LAST_CAT) {
          cat.setAttribute('draggable', 'false');
          cat.setAttribute('title', '「关于」固定在最下方');
          return;
        }
        cat.setAttribute('draggable', 'true');
        cat.addEventListener('dragstart', () => {
          dragEl = cat;
          cat._startOrder = Array.from(sr.querySelectorAll('.zk-set-cat')).map(c => c.dataset.cat).join(',');
          setTimeout(() => cat.classList.add('dragging'), 0);
        });
        cat.addEventListener('dragend', () => {
          if (dragEl) dragEl.classList.remove('dragging');
          dragEl = null;
          const nowOrder = Array.from(sr.querySelectorAll('.zk-set-cat')).map(c => c.dataset.cat).join(',');
          if (cat._startOrder && cat._startOrder === nowOrder) return;
          saveCatOrder();
        });
      });
      sidebar.addEventListener('dragover', e => {
        e.preventDefault();
        if (!dragEl) return;
        const cats = Array.from(sr.querySelectorAll('.zk-set-cat'));
        let after = null;
        for (const c of cats) {
          const r = c.getBoundingClientRect();
          if (e.clientY < r.top + r.height / 2) { after = c; break; }
        }

        if (after === dragEl) return;
        if (after == null) {
          const tail = sr.querySelector('.zk-set-cat[data-cat="' + NC_PINNED_LAST_CAT + '"]');
          if (tail) sidebar.insertBefore(dragEl, tail); else sidebar.appendChild(dragEl);
        } else sidebar.insertBefore(dragEl, after);
      });
      function saveCatOrder() {

        const order = Array.from(sr.querySelectorAll('.zk-set-cat'))
          .map(c => c.dataset.cat).filter(k => k !== NC_PINNED_LAST_CAT);
        order.forEach(k => { const s = bodyEl.querySelector('[data-section="' + k + '"]'); if (s) bodyEl.appendChild(s); });
        const c = getConfig(); if (!c.ui) c.ui = {}; c.ui.catOrder = order; setConfig(c);
        toast('已保存菜单顺序');
      }
    })();

    const helpBackdrop = document.createElement('div');
    helpBackdrop.id = 'zk-set-help-backdrop';
    const helpPop = document.createElement('div');
    helpPop.id = 'zk-set-help-pop';
    helpBackdrop.appendChild(helpPop);
    sr.appendChild(helpBackdrop);

    function openHelp(key) {
      const data = getHELP()[key];
      if (!data) return;

      const escHelp = s => escHtml(s || '-').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
      helpPop.innerHTML = `
        <div class="zk-set-help-head"><span>${escHtml(data.title || key)}</span><button id="zk-set-help-close" aria-label="关闭">&times;</button></div>
        <div class="zk-set-help-body">
          <div class="zk-set-help-sec"><h4>🎯 功能作用</h4><p>${escHelp(data.effect)}</p></div>
          <div class="zk-set-help-sec"><h4>⚙️ 实现原理</h4><p>${escHelp(data.impl)}</p></div>
          <div class="zk-set-help-sec"><h4>🔧 失效维护</h4><p>${escHelp(data.maintain)}</p></div>
          <div class="zk-set-help-sec"><h4>⚠️ 开关风险</h4><p>${escHelp(data.risk)}</p></div>
        </div>`;

      try { tTree(helpPop); } catch (e) { dbg('[NetClean] helpPop tTree 失败', e); }
      helpBackdrop.classList.add('show');
      helpPop.querySelector('#zk-set-help-close').addEventListener('click', () => { helpBackdrop.classList.remove('show'); });
    }

    sr.querySelectorAll('.zk-set-help').forEach(icon => {
      icon.addEventListener('click', function(e) {
        e.stopPropagation();
        openHelp(this.getAttribute('data-help'));
      });
    });

    helpPop.addEventListener('click', e => { e.stopPropagation(); });
    helpBackdrop.addEventListener('click', () => { helpBackdrop.classList.remove('show'); });

    function updatePauseUI() {
      const pauseBtn = sr.querySelector('.zkcs-pause');
      if (pauseBtn) {
        pauseBtn.textContent = BLOCKING_PAUSED ? '▶ 恢复全部' : '⏸️ 暂停全部';
        pauseBtn.style.color = BLOCKING_PAUSED ? '#ff5252' : '';
      }
    }

    try {
      sr.addEventListener('click', function (e) {
        const b = e.target && e.target.closest ? e.target.closest('.zk-doc-btn') : null;
        if (!b) return;
        e.preventDefault(); e.stopPropagation();
        const key = b.getAttribute('data-doc') || 'thirdParty';
        const url = NC_DOC[key] || NC_DOC.thirdParty;
        try { window.open(url, '_blank', 'noopener'); } catch (err) { try { location.href = url; } catch (e2) {} }
      }, true);
    } catch (e) {}

    try { _syncPauseUI = function () { try { updatePauseUI(); } catch (e) {} }; } catch (e) {}
    function updateStats() {
      const el = sr.querySelector('#zk-set-stats');
      const dock = sr.querySelector('.zk-ui-dock');
      if (getScriptCfg().adStats === false) {
        if (el) el.textContent = twText('统计已关闭');
        if (dock) dock.title = twText('统计已关闭');
        return;
      }
      const site = siteBlocked[HOST] || 0;

      const txt = twText('本次 ' + STATS.skippedAds + ' · 累计 ' + totalBlocked + ' · 当前站点 ' + site);
      if (el) el.textContent = txt;

      if (dock) dock.title = t('panel.autoSaveTip') + '\n' + txt;
    }
    updatePauseUI();
    updateStats();
    const statsTimer = setInterval(updateStats, 2000);

    function doPauseToggle() {

      ncTogglePauseGlobal(true);
    }
    function doExport() {

      const payload = ncBuildExportPayload(cfg);
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: NC_JSON });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'ad-cleaner-config-v6.json'; a.click();
      URL.revokeObjectURL(url);
      toast('配置已导出');
    }
    async function doImport() {
      if (!(await zkConfirm('从文件导入会覆盖当前本地配置，确定继续？', { title: '导入配置', okText: '确定导入' }))) return;
      const inp = document.createElement('input');
      inp.type = 'file';
      inp.accept = '.json,application/json';
      inp.addEventListener('change', () => {
        const file = inp.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const res = ncParseImported(JSON.parse(reader.result));
            setConfig(res.cfg);
            flushConfig();

            if (res.warnings && res.warnings.length) {
              toast('导入成功（有 ' + res.warnings.length + ' 条提示）：' + res.warnings[0]);
            } else {
              toast('导入成功，面板将刷新');
            }
            setTimeout(() => { close(); openSettings(); }, 800);
          } catch(e) { toast('导入失败：' + e.message, 'err'); }
        };
        reader.readAsText(file);
      });
      inp.click();
    }
    async function doReset() {
      if (!(await zkConfirm('⚠️ 确定恢复全部默认设置？\n\n自定义过滤列表、白名单等也会被清空。此操作不可撤销。', { title: '恢复默认设置', okText: '确定重置', danger: true }))) return;
      setConfig(JSON.parse(JSON.stringify(DEFAULT_CONFIG)));
      flushConfig();
      toast('已恢复默认设置');
      setTimeout(() => { close(); openSettings(); }, 800);
    }
    function doResetOrder() {
      const c = getConfig(); if (c.ui) { delete c.ui.catOrder; setConfig(c); flushConfig(); }
      toast('已恢复默认菜单顺序');
      close(); openSettings();
    }

    function openConfigHistory() {
      const old = document.getElementById('zk-cfg-hist'); if (old) old.remove();
      const list = getConfigHistory();
      const box = document.createElement('div');
      box.id = 'zk-cfg-hist';
      box.style.cssText = 'position:fixed;inset:0;z-index:' + NC_Z_TOP + ';background:rgba(15,23,42,.55);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:20px;';
      const card = document.createElement('div');
      card.setAttribute('role', 'dialog'); card.setAttribute('aria-modal', 'true');

      card.style.cssText = 'background:rgba(255,255,255,.66);backdrop-filter:blur(28px) saturate(1.7);-webkit-backdrop-filter:blur(28px) saturate(1.7);border:1px solid rgba(255,255,255,.55);border-radius:16px;width:520px;max-width:100%;max-height:82vh;display:flex;flex-direction:column;box-shadow:0 20px 60px rgba(0,0,0,.3),inset 0 1px 0 rgba(255,255,255,.55);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","Microsoft YaHei",sans-serif;color:#1f2937;overflow:hidden;';

      const fmtTime = (ts) => { try { return new Date(ts).toLocaleString(); } catch (e) { return String(ts); } };
      const rowsHtml = list.length
        ? list.map((h, i) => {
            let summary = '';
            try {
              const p = JSON.parse(h.data);
              const b = p.baidu || {};
              const lists = ['siteScopeList', 'pingbiurl', 'pingbikw', 'captchaWhitelist', 'captchaBlacklist'].map(k => (p[k] && p[k].length) ? k + ':' + p[k].length : null).filter(Boolean);
              summary = lists.length ? lists.join(' · ') : '常规开关变更';
            } catch (e) { summary = '快照'; }
            return '<div class="zk-hist-row" data-at="' + h.at + '" style="display:flex;align-items:center;gap:12px;padding:11px 14px;border:1px solid #eef2f7;border-radius:10px;margin-bottom:8px;cursor:pointer;transition:background .15s,border-color .15s">'
              + '<div style="flex:1;min-width:0">'
              +   '<div style="font-size:13px;font-weight:600;color:#0f172a">' + (i === 0 ? '最近一次改动前 · ' : '') + escHtml(fmtTime(h.at)) + '</div>'
              +   '<div style="font-size:11.5px;color:#94a3b8;margin-top:3px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + escHtml(summary) + '</div>'
              + '</div>'
              + '<button type="button" class="zk-hist-rollback" data-at="' + h.at + '" style="padding:6px 14px;border:1px solid #bfdbfe;background:#eff6ff;color:#1677ff;font-size:12px;font-weight:600;border-radius:8px;cursor:pointer;flex:0 0 auto">回滚到此</button>'
              + '</div>';
          }).join('')
        : '<div style="padding:34px 14px;text-align:center;color:#94a3b8;font-size:13px">暂无历史记录<br><span style="font-size:12px">修改任意设置后会自动生成快照</span></div>';

      card.innerHTML = ''
        + '<div style="padding:18px 20px 14px;border-bottom:1px solid #eef2f7;display:flex;align-items:center;justify-content:space-between">'
        +   '<div><div style="font-size:15px;font-weight:700;color:#0f172a">🕘 配置历史</div>'
        +   '<div style="font-size:11.5px;color:#94a3b8;margin-top:3px">保留最近 ' + CONFIG_HISTORY_MAX + ' 次改动前的配置，可随时回滚</div></div>'
        +   '<button type="button" class="zk-hist-close" style="border:none;background:transparent;font-size:20px;line-height:1;color:#94a3b8;cursor:pointer">×</button>'
        + '</div>'
        + '<div style="padding:14px 20px;overflow-y:auto;flex:1">' + rowsHtml + '</div>'
        + '<div style="padding:12px 20px 16px;border-top:1px solid #eef2f7;display:flex;justify-content:space-between;align-items:center">'
        +   '<button type="button" class="zk-hist-clear" style="padding:7px 14px;border:1px solid #fecaca;background:#fff;color:#ef4444;font-size:12px;font-weight:600;border-radius:8px;cursor:pointer">清空历史</button>'
        +   '<span style="font-size:11.5px;color:#94a3b8">回滚后配置立即生效</span>'
        + '</div>';
      box.appendChild(card);
      (document.body || document.documentElement).appendChild(box);

      const closeHist = () => { try { box.remove(); } catch (e) {} };
      const onEsc = (e) => { if (e.key === 'Escape') { document.removeEventListener('keydown', onEsc); closeHist(); } };
      document.addEventListener('keydown', onEsc);
      box.addEventListener('click', (e) => { if (e.target === box) { document.removeEventListener('keydown', onEsc); closeHist(); } });
      card.querySelector('.zk-hist-close').onclick = () => { document.removeEventListener('keydown', onEsc); closeHist(); };
      card.querySelector('.zk-hist-clear').onclick = async () => {
        if (!(await zkConfirm('确定清空全部配置历史？清空后无法再回滚到旧版本。', { title: '清空配置历史', okText: '确定清空', danger: true }))) return;
        clearConfigHistory(); closeHist(); toast('配置历史已清空', 'ok');
      };
      card.querySelectorAll('.zk-hist-row').forEach(row => {
        row.addEventListener('mouseenter', () => { row.style.background = '#f8fafc'; row.style.borderColor = '#bfdbfe'; });
        row.addEventListener('mouseleave', () => { row.style.background = ''; row.style.borderColor = '#eef2f7'; });
      });
      card.querySelectorAll('.zk-hist-rollback').forEach(btn => {
        btn.addEventListener('click', async (ev) => {
          ev.stopPropagation();
          const at = parseInt(btn.getAttribute('data-at'), 10);
          if (!(await zkConfirm('将把全部设置回滚到 ' + fmtTime(at) + ' 的版本。\n当前配置会自动备份一份（可在历史里再回滚回来）。继续？', { title: '回滚配置', okText: '确定回滚', danger: true }))) return;
          const r = rollbackConfigTo(at);
          closeHist();
          if (r.ok) { toast(r.msg, 'ok'); setTimeout(() => { close(); openSettings(); }, 700); }
          else toast(r.msg || '回滚失败', 'err');
        });
      });
    }

    function close() { clearInterval(statsTimer); document.removeEventListener('click', onDocClick, true); document.removeEventListener('keydown', onDocEsc, true); box.remove(); _syncPauseUI = null; _ncPanelThemeSync = null; _panelSr = null; try { flushConfig(); } catch (e) {} if (_prevFocus && _prevFocus.focus) { try { _prevFocus.focus(); } catch (e) {} } }
    box._close = close;
    box._doPauseToggle = doPauseToggle;
    box._doExport = doExport;
    box._doImport = doImport;
    box._doReset = doReset;
    box._doResetOrder = doResetOrder;
    box._updatePauseUI = updatePauseUI;
    sr.querySelector('#zk-set-settings-close').addEventListener('click', close);

    const ZK_KEEP_OPEN_IDS = ['zk-bk-mgr', 'zk-dlg', 'nc-modal'];
    function onDocClick(e) {

      if (e.isTrusted === false) return;
      if (!document.body.contains(box)) { document.removeEventListener('click', onDocClick, true); return; }
      const path = (e.composedPath && e.composedPath()) || [];
      for (let i = 0; i < path.length; i++) {
        const n = path[i];
        if (n && n.id && ZK_KEEP_OPEN_IDS.indexOf(n.id) >= 0) return;
      }
      if (!path.includes(box)) close();
    }
    setTimeout(() => { if (document.body.contains(box)) document.addEventListener('click', onDocClick, true); }, 0);

    function onDocEsc(e) {
      if (!e || e.key !== 'Escape') return;
      if (!document.body.contains(box)) { document.removeEventListener('keydown', onDocEsc, true); return; }

      if (document.getElementById('zk-dlg') || document.getElementById('zk-bk-mgr') || document.getElementById('nc-modal') || document.getElementById('zk-cfg-hist')) return;
      const hb = sr.querySelector('#zk-set-help-backdrop');
      if (hb && hb.classList.contains('show')) { hb.classList.remove('show'); e.stopImmediatePropagation(); return; }
      const ask = sr.querySelector('#zk-ask-theme');
      if (ask && !ask.hidden) { ask.hidden = true; e.stopImmediatePropagation(); return; }
      e.stopImmediatePropagation();
      close();
    }
    document.addEventListener('keydown', onDocEsc, true);

    try { tTree(sr); } catch (e) { dbg('[NetClean] tTree 转换失败', e); }

    try { ncEnhanceSelects(sr, box); } catch (e) { dbg('[NetClean] 下拉增强失败', e); }
  }

  function initCaptcha() {
    if (BLOCKING_PAUSED) return;
    const cap = () => getScriptCfg();
    if (!cap().captchaEnabled) return;
    (function () {
      const cGet = (k, d) => { try { const v = GM_getValue(k, null); return v == null ? d : v; } catch (e) { return d; } };
      const cSet = (k, v) => { try { GM_setValue(k, v); } catch (e) { dbg('[NetClean] 存储写入失败 key=' + k, e); } };
      const RULE_KEY = 'cat_rules';
      const getRules = () => cGet(RULE_KEY, {});
      const saveRules = (r) => cSet(RULE_KEY, r);
      const c$ = (s, r) => (r || document).querySelector(s);
      const c$$ = (s, r) => Array.from((r || document).querySelectorAll(s));
      const getStyle = (el) => (window.getComputedStyle ? window.getComputedStyle(el, null) : el.currentStyle);
      const cGetNum = (s) => { try { return Number(String(s).split('.')[0].replace(/[^0-9]/gi, '')) || 0; } catch (e) { return 0; } };
      const cIsVisible = (el) => { if (!el) return false; const s = getStyle(el); return s.display !== 'none' && s.visibility !== 'hidden' && cGetNum(s.width) > 0 && cGetNum(s.height) > 0; };

      const _apiBase = (v) => String(v || '').trim().replace(/\/+$/, '');
      const API_FAST = () => _apiBase(cap().captchaApiFast);
      const API_PRECISE = () => _apiBase(cap().captchaApiPrecise);

      const OCR_API_VERSION = '7.0';

      const API_MATH = () => _apiBase(cap().captchaMathApi);

      const cache = {};
      const cacheGet = (k) => { const v = cache[k]; if (v && v.exp > Date.now()) return v.val; return null; };
      const cacheSet = (k,  v, ttl) => { cache[k] = { val: v, exp: Date.now() + (ttl || 600000) }; };

      function strHash(input) { let h = 5381; input = String(input || ''); for (let i = 0; i < input.length; i++) { h = ((h << 5) + h) + input.charCodeAt(i); } return (h >>> 0).toString(36); }
      const HINTS = ['code', 'captcha', 'yzm', 'check', 'random', 'veri', 'vcode', 'verify', 'yanzhengma', '验证码', '看不清', '换一张', 'login'];

      const _tnQueue = [];
      let _tnBusy = false;
      function _tnKind(msg) {
        const s = String(msg || '');
        if (/错误|失败|出错/.test(s)) return 'err';
        if (/超时|不可用|不足|未设置|未开启|未找到|请先|请检查|无规则|过短/.test(s)) return 'warn';
        return 'ok';
      }
      function _tnDrain() {
        if (_tnBusy || !_tnQueue.length) return;
        _tnBusy = true;
        const item = _tnQueue.shift();
        let finished = false;
        const done = () => { if (finished) return; finished = true; _tnBusy = false; setTimeout(_tnDrain, 120); };
        try { zkToast(item.msg, { type: item.kind, dur: item.dur, top: true }); } catch (e) {}

        setTimeout(done, item.dur + 420);
      }
      function topNotice(msg, dur) {
        if (!msg) return;

        if (_tnQueue.length >= 4) _tnQueue.shift();
        _tnQueue.push({ msg: msg, dur: Math.max(1200, dur || 3500), kind: _tnKind(msg) });
        _tnDrain();
      }
      function attrHit(el) {
        const list = ['id', 'title', 'alt', 'name', 'className', 'src', 'placeholder'];
        for (const a of list) {
          const v = el.getAttribute ? el.getAttribute(a) : (el[a] || '');
          if (!v) continue;
          const s = String(v).toLowerCase();
          for (const h of HINTS) if (s.indexOf(h) !== -1) return true;
        }
        return false;
      }
      function isCodeLike(img) {
        if (!img || !cIsVisible(img)) return false;
        const s = getStyle(img);
        const w = cGetNum(s.width), h = cGetNum(s.height);
        if (h >= 100 || h === w) return false;
        return attrHit(img);
      }

      function preprocessCanvas(srcCanvas) {
        try {
          const w = srcCanvas.width, h = srcCanvas.height;
          if (!w || !h) return srcCanvas;
          const c = document.createElement('canvas'); c.width = w; c.height = h;
          const ctx = c.getContext('2d'); ctx.drawImage(srcCanvas, 0, 0);
          const imgData = ctx.getImageData(0, 0, w, h); const d = imgData.data;

          let totalGray = 0;
          const grays = new Float32Array(w * h);
          for (let i = 0, p = 0; i < d.length; i += 4, p++) {
            const gray = 0.299 * d[i] + 0.587 * d[i+1] + 0.114 * d[i+2];
            grays[p] = gray; totalGray += gray;
          }
          const meanGray = totalGray / (w * h);

          const threshold = Math.min(128, meanGray * 0.85);
          for (let i = 0, p = 0; i < d.length; i += 4, p++) {
            const val = grays[p] < threshold ? 0 : 255;
            d[i] = d[i+1] = d[i+2] = val;
          }

          const get = (x, y) => { if (x < 0 || y < 0 || x >= w || y >= h) return 255; return d[(y*w+x)*4]; };
          let nd = new Uint8ClampedArray(d);
          for (let y = 1; y < h - 1; y++) {
            for (let x = 1; x < w - 1; x++) {
              const idx = (y*w+x)*4;
              if (d[idx] === 0) {
                let cnt = 0;
                for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (get(x+dx, y+dy) === 0) cnt++;
                if (cnt < 3) { nd[idx] = nd[idx+1] = nd[idx+2] = 255; }
              }
            }
          }

          for (let y = 2; y < h - 2; y++) {
            for (let x = 2; x < w - 2; x++) {
              const idx = (y*w+x)*4;
              if (nd[idx] === 0) {
                const vCnt = (nd[((y-1)*w+x)*4]===0?1:0) + (nd[((y+1)*w+x)*4]===0?1:0);
                const hCnt = (nd[(y*w+x-1)*4]===0?1:0) + (nd[(y*w+x+1)*4]===0?1:0);
                if (vCnt === 0 && hCnt === 0) { nd[idx] = nd[idx+1] = nd[idx+2] = 255; }
              }
            }
          }
          for (let i = 0; i < d.length; i++) d[i] = nd[i];
          ctx.putImageData(imgData, 0, 0);
          return c;
        } catch (e) { dbg('[NetClean] preprocessCanvas 失败：', e); return srcCanvas; }
      }
      function imgToBase64(img, opts) {
        opts = opts || {};
        return new Promise((resolve, reject) => {
          try {
            const tag = img.tagName.toLowerCase();
            if (tag === 'canvas') {
              const c = opts.preprocess ? preprocessCanvas(img) : img;
              dbg('[NetClean:img] imgToBase64 canvas preprocess=' + !!opts.preprocess);
              resolve(c.toDataURL('image/png').split(',')[1]); return;
            }
            const src = img.getAttribute('src');
            dbg('[NetClean:img] imgToBase64 tag=' + tag + ' src=' + (src && src.length > 80 ? src.slice(0, 80) + '...' : src) + ' size=' + (img.naturalWidth || img.width) + 'x' + (img.naturalHeight || img.height));
            if (src && src.indexOf('data:') === 0) { resolve(src.split(',')[1]); return; }
            if (src && (src.indexOf('http') === 0 || src.indexOf('//') === 0) && src.indexOf(window.location.host) === -1) {
              const abs = src.indexOf('//') === 0 ? window.location.protocol + src : src;
              try { ncNetLog(abs, 'captcha'); } catch (e) {}
              GM_xmlhttpRequest({ url: abs, method: 'GET', responseType: 'blob', timeout: 10000,
                onload: (r) => { if (r.status !== 200) { reject('跨域拉取失败'); return; } const fr = new FileReader(); fr.onloadend = (e) => resolve(e.target.result.split(',')[1]); fr.readAsDataURL(r.response); },
                onerror: () => reject('跨域拉取异常'), ontimeout: () => reject('跨域拉取超时') });
              return;
            }
            if (!img.width || !img.height) { reject('图片尺寸为 0'); return; }
            const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
            c.getContext('2d').drawImage(img, 0, 0, img.width, img.height);
            const out = opts.preprocess ? preprocessCanvas(c) : c;
            resolve(out.toDataURL('image/png').split(',')[1]);
          } catch (e) { reject('图片转换异常：' + e.message); }
        });
      }
      const sleep = (ms) => new Promise(r => setTimeout(r, ms));
      function isGif(el) {
        if (!el || (el.tagName && el.tagName.toLowerCase() === 'canvas')) return false;
        const src = (el.getAttribute && el.getAttribute('src')) || '';
        if (src.indexOf('image/gif') !== -1) return true;
        if (/\.gif($|\?|#)/i.test(src)) return true;

        if (/misc\.php\?mod=seccode/i.test(src)) return true;
        const id = el.id || '';
        if (/^imgseccode_/i.test(id)) return true;
        return false;
      }

      async function gifRecognize(img) {
        if (cap().captchaShowHint) topNotice('正在识别 GIF 验证码（多帧采样，请稍候）…', 8000);

        const votes = {}; const SAMPLE = 22, GAP = 230;
        for (let i = 0; i < SAMPLE; i++) {
          try {
            const w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
            if (!w || !h) { await sleep(GAP); continue; }
            const c = document.createElement('canvas'); c.width = w; c.height = h;
            c.getContext('2d').drawImage(img, 0, 0, w, h);
            const code = c.toDataURL('image/png').split(',')[1];
            if (code) {
              const r = (await recognizeText(code, false) || '').trim();
              if (/^[A-Za-z0-9]{3,6}$/.test(r)) {
                const k = r.toUpperCase();
                votes[k] = (votes[k] || 0) + 1;
              }
            }
          } catch (e) {}
          await sleep(GAP);
        }
        let best = '', max = 0;
        for (const k in votes) if (votes[k] > max) { max = votes[k]; best = k; }
        if (best && cap().captchaShowHint) topNotice('GIF 识别结果：' + best + '（' + max + ' 帧一致）', 5000);
        return best;
      }
      let fast503Warned = false;
      function recFast(code) {
        return new Promise((resolve) => {
          const base = API_FAST();

          if (!base) { dbg('[NetClean:recFast] 未填写极速接口地址，已跳过（脚本不内置第三方打码平台）'); resolve(''); return; }
          try { ncNetLog(base + '/identify_GeneralCAPTCHA', 'captcha'); } catch (e) {}
          GM_xmlhttpRequest({ method: 'POST', url: base + '/identify_GeneralCAPTCHA', data: JSON.stringify({ ImageBase64: String(code) }),
            headers: { 'Content-Type': NC_JSON }, responseType: 'json', timeout: 15000,
            onload: (r) => {
              dbg('[NetClean:recFast] recFast onload status=' + r.status + ' response=', r.response);
              if (r.status === 200 && r.response && r.response.result) resolve(r.response.result);
              else {
                if (r.status === 503 && !fast503Warned) { fast503Warned = true; topNotice('极速接口暂不可用（503），建议改用「精准」引擎并填写接口地址与识别码', 6000); }
                else if (r.status !== 200 || (r.response && r.response.msg)) dbg('[NetClean:recFast] 无有效结果：status=' + r.status + ' msg=' + (r.response && r.response.msg ? r.response.msg : '空'));
                resolve('');
              }
            },
            onerror: (e) => {
              const detail = e && typeof e === 'object' ? JSON.stringify({ status: e.status, statusText: e.statusText, error: e.error, response: e.responseText || e.response, readyState: e.readyState, finalUrl: e.finalUrl }) : String(e);
              dbg('[NetClean:recFast] 请求异常：', e, detail);
              resolve('');
            },
            ontimeout: () => { dbg('[NetClean:recFast] 请求超时（15s）'); resolve(''); } });
        });
      }
      function recPrecise(postData) {
        return new Promise((resolve) => {
          const base = API_PRECISE();

          if (!base) { dbg('[NetClean:recPrecise] 未填写精准接口地址，已跳过（脚本不内置第三方打码平台）'); resolve(null); return; }
          postData.idCard = cap().captchaPreciseId || '';
          postData.version = LIKE996_API_VERSION;

          try { ncNetLog(base + '/hello', 'captcha'); } catch (e) {}
          GM_xmlhttpRequest({ method: 'POST', url: base + '/hello', data: JSON.stringify(postData),
            headers: { 'Content-Type': 'application/json; charset=UTF-8', 'path': window.location.href }, responseType: 'json', timeout: 20000,
            onload: (r) => {
              const d = r.response || {};

              const isSuccess = d.valid === true || d.code === 200 || (d.data && !d.msg);
              if (isSuccess) {
                const desc = String(d.description || '');
                if (desc && /版本过低|停止使用|请升级|请更新|升级地址/.test(desc)) {
                  const linkMatch = desc.match(/href=["']([^"']+)["']/);
                  const link = linkMatch ? linkMatch[1] : '';
                  dbg('[NetClean:recPrecise] 服务端返回版本过低警告：', desc);
                  if (cap().captchaShowHint) topNotice('识别服务提示：' + (link ? '当前版本过低，请升级 ' + link : desc), 8000);
                }
                resolve(d); return;
              }
              const err = d.description || d.msg || (r.status !== 200 ? 'HTTP ' + r.status : '接口返回无效');

              dbg('[NetClean:recPrecise] 识别失败：', err, 'postData=', JSON.parse(JSON.stringify(postData, (k, v) => (k === 'img' || k === 'big_image' || k === 'small_image') ? (v && v.length > 20 ? v.slice(0, 20) + '...' : v) : (k === 'idCard' || k === 'token' || k === 'id_card') ? (v ? String(v).slice(0, 4) + '****' : v) : v)));
              if (err && cap().captchaShowHint) topNotice('识别错误：' + err, 5000);
              resolve(null);
            },
            onerror: (e) => { dbg('[NetClean:recPrecise] 请求异常：', e); resolve(null); },
            ontimeout: () => { dbg('[NetClean:recPrecise] 请求超时（20s）'); resolve(null); } });
        });
      }
      function recMath(code) {
        return new Promise((resolve) => {
          const api = API_MATH();
          if (!api) { topNotice('算术验证码需先在设置里填写「接口地址」（见文档第三方服务）'); resolve(''); return; }
          const token = (cap().captchaYunmaToken || '').replace(/\+/g, '%2B');
          if (!token) { topNotice('算术验证码请先填写服务 Token'); resolve(''); return; }

          const yunmaDev = String(cap().captchaYunmaDev || '').trim();
          const yunmaData = { image: String(code), type: '50100', token: token };
          if (yunmaDev) yunmaData.developer_tag = yunmaDev;
          try { ncNetLog(api, 'captcha'); } catch (e) {}
          GM_xmlhttpRequest({ method: 'POST', url: api, data: JSON.stringify(yunmaData),
            headers: { 'Content-Type': NC_JSON }, responseType: 'json', timeout: 15000,
            onload: (r) => { const d = r.response || {}; if (d.msg === '识别成功' && d.data && d.data.data) resolve(String(d.data.data));
              else if (d.msg === '余额不足') { topNotice('识别服务余额不足，请自行充值'); resolve(''); } else { topNotice('请检查服务 Token 是否正确'); resolve(''); } },
            onerror: () => resolve(''), ontimeout: () => { topNotice('识别接口超时，请稍后重试'); resolve(''); } });
        });
      }
      async function recognizeText(code, isMath) {
        const eng = cap().captchaEngine;

        const cacheKey = 'RT_' + strHash((code || '') + '|' + eng + '|' + (isMath ? 1 : 0));
        const cached = cacheGet(cacheKey);
        if (cached !== null) { dbg('[NetClean:ocr] recognizeText 命中本地缓存：', cached); return cached; }
        dbg('[NetClean:ocr] recognizeText isMath=' + isMath + ' engine=' + eng + ' preciseId=' + (cap().captchaPreciseId || '(空)') + ' codeLen=' + (code ? code.length : 0));
        let ans = '';
        if (isMath) { const m = await recMath(code); dbg('[NetClean:recMath] recMath result=', m); if (m) { ans = m; } }
        if (!ans) {
          if (eng === 'fast' || eng === 'auto') { const r = await recFast(code); dbg('[NetClean:recFast] recFast result=', r); if (r) { ans = r; } }
        }
        if (!ans && (eng === 'precise' || eng === 'auto')) {
          if (!cap().captchaPreciseId) {
            if (eng === 'precise') topNotice('未设置「精准」识别码，请到设置填写');
            else if (eng === 'auto') dbg('[NetClean:ocr] auto 模式 fast 未识别，未配置 precise 识别码，跳过 precise');
          } else {
            const d = await recPrecise({ img: code, ocr_type: 1 });
            dbg('[NetClean:recPrecise] recPrecise result=', d);
            if (d && d.data) { ans = d.data; }
          }
        }
        if (ans) cacheSet(cacheKey, ans, 600000);
        return ans;
      }
      function writeCode(ans, input) {
        ans = String(ans).replace(/\s+/g, '');
        if (!input) return;
        input.value = ans;
        if (typeof InputEvent !== 'undefined') {
          input.dispatchEvent(new InputEvent('input', { bubbles: true }));
          ['input', 'change', 'focus', 'keypress', 'keyup', 'keydown', 'select'].forEach(ev => { const e = document.createEvent('HTMLEvents'); e.initEvent(ev, true, true); input.dispatchEvent(e); });
          const names = Object.keys(input);
          for (const n of names) { const o = input[n]; if (o && typeof o === 'object') { for (const f of Object.keys(o)) { if (f.toLowerCase().endsWith('change')) { try { o[f](new Event('change')); } catch (e) {} } } } }
          input.value = ans;
        } else if (typeof KeyboardEvent !== 'undefined') { input.dispatchEvent(new KeyboardEvent('input')); }
      }
      function urlKey() { return window.location.href.split('?')[0]; }
      function findInputNear(img) {
        let p = img.parentNode;
        for (let i = 0; i < 4 && p; i++) {
          const ins = c$$('input', p).filter(x => cGetNum(getStyle(x).width) > 50 && x.getAttribute('type') !== 'password');
          if (ins.length) return ins[ins.length - 1];
          p = p.parentNode;
        }
        return null;
      }
      function autoFind() {

        const discuzImgs = c$$('img[id^="imgseccode_"]').filter(cIsVisible);
        for (const img of discuzImgs) {
          const input = c$('input[name="seccodeverify"]') || findInputNear(img);
          if (input && cIsVisible(input)) return { img, input, type: 'img', discuz: true };
        }
        const imgs = c$$('img, canvas').filter(isCodeLike);
        for (const img of imgs) { const input = findInputNear(img); if (input) return { img, input, type: img.tagName.toLowerCase() === 'canvas' ? 'canvas' : 'img' }; }
        const divs = c$$('div').filter(d => { if (!cIsVisible(d)) return false; const bg = getStyle(d).backgroundImage; return bg && bg !== 'none' && attrHit(d) && cGetNum(getStyle(d).width) > 30 && cGetNum(getStyle(d).width) < 150; });
        for (const d of divs) { const input = findInputNear(d); if (input) return { img: d, input, type: 'div' }; }
        return null;
      }
      const gifCache = {};

      const _recCache = Object.create(null);
      const _REC_TTL = 5 * 60 * 1000;
      function recCacheGet(code) {
        const e = _recCache[code];
        if (e && Date.now() - e.t < _REC_TTL) return e.ans;
        if (e) delete _recCache[code];
        return null;
      }
      function recCacheSet(code, ans) { if (ans != null) _recCache[code] = { ans: ans, t: Date.now() }; }
      async function recognizeCached(code, isMath) {
        const cached = recCacheGet(code);
        if (cached != null) { if (cap().captchaShowHint) topNotice('复用已识别结果（防重复请求）', 1500); return cached; }
        const ans = await recognizeText(code, isMath);
        recCacheSet(code, ans);
        return ans;
      }
      async function processOne(target) {
        try {
          const isMath = !!target.math;
          let ans;
          const maybeGif = (isGif(target.img) || target.discuz) && !isMath;
          if (maybeGif) {

            try {
              const code = await imgToBase64(target.img);
              if (code) {
                const prev = target._last; if (prev && prev === code) { if (cap().captchaShowHint) topNotice('验证码未变化，跳过重复识别', 2000); return; }
                target._last = code;
                ans = await recognizeCached(code, isMath);
                if (ans && cap().captchaShowHint) topNotice('已静态识别：' + ans, 2000);
              }
            } catch (e) { dbg('[NetClean] 静态识别尝试失败：', e); }
            if (!ans) {
              const key = target.img.src || genSelector(target.img) || 'g';
              const now = Date.now();
              if (gifCache[key] && now - gifCache[key].t < 30000 && gifCache[key].ans) {
                ans = gifCache[key].ans;
              } else {
                ans = await gifRecognize(target.img);
                if (ans) gifCache[key] = { ans, t: now };
              }
            }
          } else {

            const isCanvas = target.img.tagName.toLowerCase() === 'canvas';
            let code = '';
            try {
              code = await imgToBase64(target.img, { preprocess: true });
            } catch (e) { dbg('[NetClean] imgToBase64 失败：', e); }
            if (!code) { dbg('[NetClean] imgToBase64 返回空'); return; }
            const prev = target._last; if (prev && prev === code) return;
            target._last = code;
            ans = await recognizeCached(code, isMath);

            if (!ans) {
              try {
                const code2 = await imgToBase64(target.img);
                if (code2 && code2 !== code) {
                  dbg('[NetClean:ocr] 预处理识别失败，尝试原图识别');
                  ans = await recognizeText(code2, isMath);
                }
              } catch (e) { dbg('[NetClean] 原图重试失败：', e); }
            }
          }
          if (ans) writeCode(ans, target.input);
          else dbg('[NetClean] 未识别出结果：img=', target.img, 'input=', target.input, 'target=', target);
        } catch (e) { dbg('[NetClean] processOne 异常：', e); }
      }
      async function slideSolve(rule) {
        const { big_image, small_image, move_item } = rule;
        const big = c$(big_image), small = c$(small_image), move = c$(move_item);
        if (!big || !small || !move || !cIsVisible(big) || !cIsVisible(small) || !cIsVisible(move)) return;
        const bigB64 = await imgToBase64(big), smallB64 = await imgToBase64(small);
        if (!bigB64 || !smallB64) return;
        const hash = 'slide_' + (bigB64.length + '_' + smallB64.length);
        if (cacheGet(hash)) return; cacheSet(hash, 1, 3600000);
        const d = await recPrecise({ big_image: bigB64, small_image: smallB64, big_image_width: cGetNum(getStyle(big).width), small_image_width: cGetNum(getStyle(small).width), ocr_type: 4 });
        if (d && d.data) moveSlider(move, cGetNum(d.data) + 5);
      }
      function moveSlider(btn, distance) {
        if (!distance) return;
        const rect = btn.getBoundingClientRect();
        const clientX = rect.x + rect.width / 2 - 2, clientY = rect.y + rect.height / 2 - 2;
        btn.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true, view: window, clientX, clientY, screenX: clientX, screenY: clientY }));
        let dx = 0, side = 0;
        (function step() {
          if (side++ > 60) { finishSlide(btn, clientX + dx, clientY); return; }
          const temp = 5 + Math.random();
          const residue = distance - dx;
          const run = residue > distance / 2 ? 30 : residue > distance / 4 ? 120 : 220;
          dx += temp; const _x = clientX + dx, _y = clientY - 1;
          if (residue <= 0) { finishSlide(btn, _x, _y); return; }
          btn.dispatchEvent(new MouseEvent('mousemove', { bubbles: true, cancelable: true, view: window, clientX: _x, clientY: _y, screenX: _x, screenY: _y }));
          setTimeout(step, run);
        })();
      }
      function finishSlide(btn, x, y) { setTimeout(() => btn.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, cancelable: true, view: window, clientX: x, clientY: y, screenX: x, screenY: y })), 200 + Math.random() * 400); }
      function slideBehaviorSolve(rule) {
        const move = c$(rule.move_item);
        if (!move || !cIsVisible(move)) return;
        const w = cGetNum(getStyle(move.parentNode).width);
        if (!w) return;
        const hash = 'sb_' + w; if (cacheGet(hash)) return; cacheSet(hash, 1, 60000);
        recPrecise({ ocr_type: 5, small_image_width: w, salt: Date.now() }).then(d => { if (d && d.data) moveSlider(move, cGetNum(d.data) + 5); });
      }

      function resolveImg(rule) {
        if (!rule) return null;
        if (rule.type === 'canvas') return document.querySelectorAll('canvas')[rule.imgIndex] || null;
        let img = c$(rule.img);
        if (!img && rule.img && /^#imgseccode_[A-Za-z0-9]+$/i.test(rule.img)) {
          img = c$('[id^="imgseccode_"]');
        }
        return img;
      }
      let lastRun = 0;
      function tick() {
        if (!cap().captchaEnabled) return;
        const now = Date.now(); if (now - lastRun < 400) return; lastRun = now;
        try {
          const rules = getRules(); const key = urlKey();
          if (rules[key]) {
            const r = rules[key];
            if (r.type === 'img' || r.type === 'canvas' || r.type === 'div') {
              const img = resolveImg(r);
              const input = c$(r.input) || document.querySelectorAll('input')[r.inputIndex];
              if (img && input) processOne({ img, input, math: r.math, discuz: r.discuz || /^imgseccode_/i.test(img.id || '') });
            } else if (r.type === 'slide') { if (cap().captchaSlide) slideSolve(r); }
            else if (r.type === 'slideBehavior') { if (cap().captchaSlide) slideBehaviorSolve(r); }
          } else if (cap().captchaAutoFind) {
            const found = autoFind(); if (found) processOne(found);
          }
        } catch (e) {}
      }

      async function forceRecognize() {
        if (!cap().captchaEnabled) { topNotice('验证码识别未开启（请先在设置开启）', 4000); return; }
        topNotice('正在识别当前页验证码…', 4000);
        let target = null;
        const rules = getRules(); const key = urlKey();
        if (rules[key]) {
          const r = rules[key];
          if (r.type === 'slide') { if (cap().captchaSlide) { await slideSolve(r); topNotice('已尝试滑动识别'); } return; }
          if (r.type === 'slideBehavior') { if (cap().captchaSlide) { await slideBehaviorSolve(r); topNotice('已尝试滑块识别'); } return; }
          const img = resolveImg(r);
          const input = c$(r.input) || document.querySelectorAll('input')[r.inputIndex];
          if (img && input) target = { img, input, math: r.math, discuz: r.discuz || /^imgseccode_/i.test(img.id || '') };
        }
        if (!target) {
          const dImg = c$('[id^="imgseccode_"]');
          if (dImg) {
            const modal = dImg.closest('.ivu-modal') || dImg.closest('[class*="modal"]');
            const dInput = modal ? modal.querySelector('input') : (c$('input[name="seccodeverify"]') || c$('input'));
            if (dInput) target = { img: dImg, input: dInput, discuz: true };
          }
        }
        if (!target && cap().captchaAutoFind) {
          const found = autoFind(); if (found) target = found;
        }
        if (!target) { topNotice('未找到验证码图片：请先打开验证码弹窗，或「手动加规则」', 5000); return; }
        try {
          await processOne(target);
          const v = target.input && target.input.value ? target.input.value : '';
          dbg('[NetClean:ocr] 识别结束 input.value=', v);
          if (v) topNotice('已识别并填入：' + v, 5000);
          else {
            const isFile = window.location.protocol === 'file:';
            const msg = isFile
              ? '识别失败：本地文件页面不允许联网识别。请换一个正常的 https 网页再试。'
              : '识别失败：识别服务暂时没有返回结果。可在设置「验证码识别」里填写识别码后重试，或稍后再试一次。';
            topNotice(msg, 7000);
          }
        } catch (err) {
          dbg('[NetClean] forceRecognize 识别异常：', err);
          topNotice('识别出错，请稍后重试', 5000);
        }
      }
      let moTimer = null;
      function observe() {

        ncObserve(document.body || document.documentElement, function () { if (moTimer) return; moTimer = setTimeout(() => { moTimer = null; tick(); }, 300); }, { childList: true, subtree: true });
      }
      function inBlacklist() { const url = window.location.href; return (getConfig().captchaBlacklist || []).some(s => s && url.indexOf(s) !== -1); }
      function indexOfEl(tag, el) { return Array.from(document.querySelectorAll(tag)).indexOf(el); }

      function looksDynamicId(id) {
        if (!id) return false;
        const m = String(id).match(/^(.+_)([A-Za-z0-9]+)$/);
        if (!m) return false;
        const suffix = m[2];
        return suffix.length >= 4 && /[A-Za-z]/.test(suffix) && /[0-9]/.test(suffix);
      }
      function genSelector(el) {
        if (el.id) {
          if (looksDynamicId(el.id)) {
            const prefix = el.id.replace(/^(.+_)[A-Za-z0-9]+$/, '$1');
            return '[id^="' + prefix + '"]';
          }
          return '#' + el.id;
        }
        if (el.name) { const s = el.tagName.toLowerCase() + "[name='" + el.name + "']"; if (c$(s)) return s; }
        let path = [], node = el;
        while (node && node.nodeType === 1 && path.length < 6) {
          let sel = node.nodeName.toLowerCase();
          if (node.id) { sel += '#' + node.id; path.unshift(sel); break; }
          const cls = node.className && typeof node.className === 'string' ? node.className.trim().split(/\s+/)[0] : '';
          if (cls) sel += '.' + cls;
          path.unshift(sel); node = node.parentNode;
        }
        return path.join(' > ');
      }
      function addRuleManually() {
        topNotice('请右键点击验证码图片（或滑块大图）', 20000);
        const onCtx = async (e) => {
          if (e.button !== 2) return; e.preventDefault(); document.removeEventListener('contextmenu', onCtx, true);
          const img = e.target;

          const isText = await zkConfirm('请选择该验证码的类型：\n· 文字类：数字 / 字母 / 算术验证码（需要填字）\n· 滑动类：滑动拼图 / 滑块行为验证码', { title: '验证码类型', okText: '文字类', cancelText: '滑动类' });
          if (!isText) { setupSlideRule(img); return; }
          topNotice('请左键点击验证码输入框', 20000);
          const onClick = async (ev) => {
            ev.preventDefault(); document.removeEventListener('click', onClick, true);
            const input = ev.target;
            if (input.tagName !== 'INPUT') { topNotice('请点击 INPUT 输入框'); addRuleManually(); return; }

            const isMath = await zkConfirm('请选择该验证码的子类：\n· 算术：算术题（需云码 Token 识别）\n· 数英：纯数字 / 字母（本地识别）', { title: '验证码子类', okText: '算术', cancelText: '数英' });
            const rules = getRules();
            const isDiscuz = /^imgseccode_/i.test(img.id || '');
            rules[urlKey()] = { type: img.tagName.toLowerCase() === 'canvas' ? 'canvas' : 'img', img: genSelector(img), input: genSelector(input), imgIndex: indexOfEl('canvas', img), inputIndex: indexOfEl('input', input), math: isMath, discuz: isDiscuz };
            saveRules(rules); topNotice('规则已保存，刷新后生效'); tick();
          };
          document.addEventListener('click', onClick, true);
        };
        document.addEventListener('contextmenu', onCtx, true);
      }
      function setupSlideRule(bigImg) {
        topNotice('滑动类：请右键点击小图', 15000);
        const onCtx = (e) => {
          if (e.button !== 2) return; e.preventDefault(); document.removeEventListener('contextmenu', onCtx, true);
          const small = e.target;
          topNotice('滑动类：请右键点击滑块', 15000);
          const onCtx2 = (e2) => {
            if (e2.button !== 2) return; e2.preventDefault(); document.removeEventListener('contextmenu', onCtx2, true);
            const move = e2.target; const rules = getRules();
            const behavior = small.tagName === 'DIV' || cGetNum(getStyle(small).width) < 60;
            rules[urlKey()] = behavior ? { type: 'slideBehavior', move_item: genSelector(move) } : { type: 'slide', big_image: genSelector(bigImg), small_image: genSelector(small), move_item: genSelector(move) };
            saveRules(rules); topNotice('滑动规则已保存');
            if (cap().captchaSlide) (behavior ? slideBehaviorSolve(rules[urlKey()]) : slideSolve(rules[urlKey()]));
          };
          document.addEventListener('contextmenu', onCtx2, true);
        };
        document.addEventListener('contextmenu', onCtx, true);
      }
      function delRule() {
        const rules = getRules(); const k = urlKey();
        if (rules[k]) { delete rules[k]; saveRules(rules); topNotice('当前页面规则已删除，刷新后生效'); } else topNotice('当前页面无规则');
      }
      function createThemedModal(title, bodyHtml, width) {

        const existing = document.getElementById('nc-modal');
        if (existing) { try { existing.remove(); } catch (e) {} }
        const host = document.createElement('div');
        host.id = 'nc-modal';

        try { if (uiTheme() === 'dark') host.classList.add('nc-dark'); } catch (e) {}
        host.style.cssText = 'position:fixed;inset:0;z-index:' + NC_Z_TOP + ';display:flex;align-items:center;justify-content:center;background:rgba(15,23,42,.45);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,"PingFang SC","Microsoft YaHei",sans-serif;';
        const sr = host.attachShadow({ mode: 'open' });
        sr.innerHTML = `
          <style>
            *{box-sizing:border-box}
            
            .nc-modal-wrap{width:${width || '520px'};max-width:94vw;max-height:86vh;display:flex;flex-direction:column;background:rgba(255,255,255,.66);backdrop-filter:blur(28px) saturate(1.7);-webkit-backdrop-filter:blur(28px) saturate(1.7);border-radius:16px;box-shadow:0 24px 80px rgba(0,0,0,.35),0 0 0 1px rgba(255,255,255,.2) inset;border:1px solid rgba(255,255,255,.55);animation:ncModalIn .25s ease;pointer-events:auto}
            .nc-modal-head{padding:14px 18px;background:linear-gradient(90deg,rgba(22,119,255,.14),rgba(56,189,248,.07));color:#0b57d0;font-weight:700;font-size:15px;display:flex;justify-content:space-between;align-items:center;border-radius:16px 16px 0 0}
            .nc-modal-head span{letter-spacing:-.2px}
            .nc-modal-close{width:28px;height:28px;border:none;background:rgba(255,255,255,.55);color:#475569;border-radius:50%;cursor:pointer;font-size:18px;line-height:28px;display:flex;align-items:center;justify-content:center;transition:background .2s,transform .2s}
            .nc-modal-close:hover{background:rgba(255,255,255,.85);transform:rotate(90deg)}
            .nc-modal-body{padding:18px;overflow-y:auto;color:#1e293b}
            .nc-modal-foot{padding:14px 18px;border-top:1px solid rgba(15,23,42,.08);display:flex;justify-content:flex-end;gap:10px;background:rgba(255,255,255,.14);border-radius:0 0 16px 16px}
            .nc-btn{border:none;padding:8px 16px;border-radius:8px;cursor:pointer;font-size:13px;font-weight:500;transition:background .2s,color .2s,box-shadow .2s,transform .2s}
            .nc-btn.primary{background:linear-gradient(90deg,#1677ff,#38bdf8);color:#fff;box-shadow:0 2px 8px rgba(22,119,255,.25)}
            .nc-btn.primary:hover{transform:translateY(-1px);box-shadow:0 4px 12px rgba(22,119,255,.35)}
            .nc-btn.secondary{background:rgba(255,255,255,.34);color:#475569;border:1px solid rgba(255,255,255,.62)}
            .nc-btn.secondary:hover{background:rgba(255,255,255,.55);border-color:#94a3b8}
            .nc-btn.danger{background:transparent;color:#ef4444;border:1px solid #fecaca}
            .nc-btn.danger:hover{background:#fef2f2}
            @keyframes ncModalIn{from{opacity:0;transform:translateY(12px) scale(.97)}to{opacity:1;transform:translateY(0) scale(1)}}
            
            .nc-btn:focus-visible,.nc-modal-close:focus-visible{outline:2px solid #1677ff;outline-offset:2px}
            @media (prefers-reduced-motion: reduce){.nc-modal-wrap{animation:none!important;transition:none!important}}
            .nc-empty{text-align:center;color:#94a3b8;font-size:13px;padding:22px 0}
            
            :host(.nc-dark) .nc-modal-wrap{background:rgba(22,24,34,.78);border-color:rgba(120,170,225,.2);color:#dbe7f5}
            :host(.nc-dark) .nc-modal-head{background:linear-gradient(90deg,rgba(96,165,250,.16),rgba(59,130,246,.06));color:#eaf2ff}
            :host(.nc-dark) .nc-modal-close{background:rgba(255,255,255,.08);color:#bcd2ec}
            :host(.nc-dark) .nc-modal-close:hover{background:rgba(255,255,255,.16)}
            :host(.nc-dark) .nc-modal-body{color:#c2d4e8}
            :host(.nc-dark) .nc-modal-foot{background:rgba(255,255,255,.04);border-top-color:rgba(140,175,215,.18)}
            :host(.nc-dark) .nc-btn.secondary{background:rgba(255,255,255,.07);border-color:rgba(120,170,225,.26);color:#bcd2ec}
            :host(.nc-dark) .nc-btn.secondary:hover{background:rgba(255,255,255,.14)}
            :host(.nc-dark) .nc-empty{color:#8fa3b8}
          </style>
          <div class="nc-modal-wrap" role="dialog" aria-modal="true">
            <div class="nc-modal-head"><span>${escapeHtml(title)}</span><button class="nc-modal-close" title="关闭" aria-label="关闭">&times;</button></div>
            <div class="nc-modal-body">${bodyHtml}</div>
          </div>
        `;
        document.body.appendChild(host);
        function close() { document.removeEventListener('keydown', onKey); host.remove(); }
        sr.querySelector('.nc-modal-close').onclick = close;
        host.addEventListener('click', e => { if (e.target === host) close(); });
        function onKey(e) { if (e.key === 'Escape') close(); }
        document.addEventListener('keydown', onKey);
        return { host, sr, close };
      }
      function showPromptModal(message, defaultValue) {
        return new Promise(resolve => {
          let resolved = false;
          const { sr, host, close } = createThemedModal('添加黑名单', '', '420px');
          const body = sr.querySelector('.nc-modal-body');
          body.innerHTML = `<p style="margin:0 0 12px;font-size:13px;color:#475569;line-height:1.6">${escapeHtml(message)}</p>
            <input type="text" class="nc-prompt-inp" value="${escapeHtml(defaultValue || '')}" style="width:100%;padding:10px 12px;border:1px solid rgba(255,255,255,.62);background:rgba(255,255,255,.34);border-radius:8px;font-size:13px;outline:none;color:#1e293b;transition:all .2s" placeholder="输入网址片段">`;
          const foot = document.createElement('div'); foot.className = 'nc-modal-foot';
          foot.innerHTML = '<button class="nc-btn primary" data-act="ok">添加规则</button><button class="nc-btn secondary" data-act="cancel">放弃</button>';
          sr.querySelector('.nc-modal-wrap').appendChild(foot);
          const inp = sr.querySelector('.nc-prompt-inp');
          inp.focus(); inp.select();
          inp.addEventListener('focus', () => { inp.style.borderColor = '#1677ff'; inp.style.boxShadow = '0 0 0 3px rgba(22,119,255,.1)'; });
          inp.addEventListener('blur', () => { inp.style.borderColor = 'rgba(255,255,255,.62)'; inp.style.boxShadow = 'none'; });
          function done(v) { if (resolved) return; resolved = true; close(); resolve(v); }
          sr.querySelector('[data-act="ok"]').onclick = () => done(inp.value.trim() || null);
          sr.querySelector('[data-act="cancel"]').onclick = () => done(null);
          inp.addEventListener('keydown', e => { if (e.key === 'Enter') sr.querySelector('[data-act="ok"]').click(); if (e.key === 'Escape') sr.querySelector('[data-act="cancel"]').click(); });
          host.addEventListener('click', e => { if (e.target === host) done(null); });
        });
      }
      function manageBlacklist() {
        const list = (getConfig().captchaBlacklist || []).slice();
        const { sr, host, close } = createThemedModal('验证码识别黑名单', '', '620px');
        const wrap = sr.querySelector('.nc-modal-body');
        const foot = document.createElement('div'); foot.className = 'nc-modal-foot';
        foot.innerHTML = '<button class="nc-btn primary" id="nc-bl-add" title="添加新的跳过规则">➕ 添加</button>';
        sr.querySelector('.nc-modal-wrap').appendChild(foot);
        const CSS = `<style>
          .nc-bl-table{width:100%;border-collapse:separate;border-spacing:0;font-size:13px}
          .nc-bl-table th{padding:10px 12px;background:rgba(255,255,255,.22);color:#475569;font-weight:600;text-align:left;border-bottom:1px solid rgba(15,23,42,.08)}
          .nc-bl-table th:last-child{width:90px;text-align:center}
          .nc-bl-table td{padding:10px 12px;border-bottom:1px solid rgba(15,23,42,.06);color:#1e293b;word-break:break-all}
          .nc-bl-table tr:last-child td{border-bottom:none}
          .nc-bl-table tr:hover td{background:rgba(255,255,255,.35)}
          .nc-bl-remove{border:none;background:transparent;color:#ef4444;padding:5px 12px;border-radius:6px;cursor:pointer;font-size:12px;font-weight:500;transition:all .2s}
          .nc-bl-remove:hover{background:#fef2f2}
        </style>`;
        function render() {
          const has = list.length;
          wrap.innerHTML = CSS + (has ? `<table class="nc-bl-table"><thead><tr><th>URL 包含字符串</th><th>操作</th></tr></thead><tbody>${list.map((s, i) => `<tr><td>${escapeHtml(s)}</td><td style="text-align:center"><button class="nc-bl-remove" data-i="${i}" title="移除此项">移除</button></td></tr>`).join('')}</tbody></table>` : '<div class="nc-empty">暂无黑名单，点击「添加」可跳过指定网址的验证码识别</div>');
          wrap.querySelectorAll('.nc-bl-remove').forEach(b => b.onclick = () => {
            const idx = Number(b.dataset.i);
            list.splice(idx, 1);
            const cfg = getConfig(); cfg.captchaBlacklist = list; setConfig(cfg);
            render();
          });
        }
        render();
        sr.querySelector('#nc-bl-add').onclick = async () => {
          const z = await showPromptModal('输入字符串，任何 URL 包含该字符串的网页都将被跳过验证码识别。', '');
          if (!z) return;
          if (list.indexOf(z) === -1) { list.push(z); const cfg = getConfig(); cfg.captchaBlacklist = list; setConfig(cfg); render(); topNotice('已添加，刷新页面生效'); } else topNotice('已在黑名单中');
        };
      }

      function mountButton() {
        if (typeof sessionStorage !== 'undefined') {
          try { if (sessionStorage.getItem('cat_gear_hidden') === '1') return; } catch(e) {}
        }
        const gear = document.createElement('div');
        gear.id = 'cat_gear';
        gear.textContent = '识';
        gear.title = '拖动调整位置｜左键打开菜单｜菜单里可隐藏（刷新恢复）';

        gear.setAttribute('tabindex', '0');
        gear.setAttribute('role', 'button');
        gear.setAttribute('aria-label', '验证码识别工具');
        gear.style.cssText = 'position:fixed;right:calc(12px + env(safe-area-inset-right));bottom:calc(120px + env(safe-area-inset-bottom));width:44px;height:44px;border-radius:50%;background:linear-gradient(135deg,#1677ff,#38bdf8);color:#fff;font-size:18px;font-weight:700;line-height:44px;text-align:center;cursor:pointer;z-index:2147483646;box-shadow:0 6px 20px rgba(22,119,255,.35);transition:box-shadow .2s,filter .2s;user-select:none;touch-action:none;';

        try {
          const pos = GM_getValue('cat_gear_pos');
          if (pos && typeof pos === 'object' && pos.right != null && pos.bottom != null) {
            gear.style.right = pos.right + 'px';
            gear.style.bottom = pos.bottom + 'px';
          }
        } catch(e) {}
        ncMakeDraggable(gear, 'cat_gear_pos');
        gear.addEventListener('keydown', (ev) => {
          if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); gear.click(); }
        });
        gear.onclick = (e) => {
          if (gear._dragged) { gear._dragged = false; return; }
          let menu = document.getElementById('cat_menu');
          if (menu) { menu.remove(); return; }
          const rect = gear.getBoundingClientRect();
          menu = document.createElement('div');
          menu.id = 'cat_menu';
          menu.style.cssText = 'position:fixed;right:' + Math.max(8, window.innerWidth - rect.left - 8) + 'px;bottom:' + Math.max(8, window.innerHeight - rect.top - 8) + 'px;width:168px;background:#fff;border:1px solid rgba(15,23,42,.06);border-radius:14px;z-index:' + NC_Z_TOP + ';box-shadow:0 12px 36px rgba(15,23,42,.16),0 2px 8px rgba(15,23,42,.08);font-family:"Microsoft YaHei";font-size:13px;overflow:hidden;';
          menu.innerHTML = '<div style="padding:8px 12px;font-weight:700;border-bottom:1px solid #eee;">验证码识别</div>'
            + '<div data-act="fill" style="padding:9px 12px;cursor:pointer;border-bottom:1px solid #eee;font-weight:700;color:#1677ff;">🤖 识别并填入</div>'
            + '<div data-act="add" style="padding:9px 12px;cursor:pointer;border-bottom:1px solid #eee;">➕ 手动加规则</div>'
            + '<div data-act="del" style="padding:9px 12px;cursor:pointer;border-bottom:1px solid #eee;">🗑 删当前页规则</div>'
            + '<div data-act="bl" style="padding:9px 12px;cursor:pointer;border-bottom:1px solid #eee;">🚫 管理黑名单</div>'
            + '<div data-act="hide" style="padding:9px 12px;cursor:pointer;color:#c33;">🙈 隐藏按钮（刷新恢复）</div>';
          if (!document.getElementById('nc-cat-menu-css')) {
            const st = document.createElement('style');
            st.id = 'nc-cat-menu-css';
            st.textContent = '#cat_menu [data-act]{transition:background .15s,padding-left .15s}' +
              '#cat_menu [data-act]:hover{background:rgba(22,119,255,.08);padding-left:16px}' +
              '#cat_gear:hover{box-shadow:0 10px 28px rgba(22,119,255,.5);filter:brightness(1.08)}';
            (document.head || document.documentElement).appendChild(st);
          }
          (document.body || document.documentElement).appendChild(menu);

          let _catBd = null;
          const closeMenuNow = () => {
            if (_catBd) { try { document.removeEventListener('click', _catBd, true); } catch (e) {} _catBd = null; }
            if (menu.parentNode) menu.remove();
          };
          menu.querySelector('[data-act="fill"]').onclick = () => { closeMenuNow(); forceRecognize(); };
          menu.querySelector('[data-act="add"]').onclick = () => { closeMenuNow(); addRuleManually(); };
          menu.querySelector('[data-act="del"]').onclick = () => { closeMenuNow(); delRule(); };
          menu.querySelector('[data-act="bl"]').onclick = () => { closeMenuNow(); manageBlacklist(); };
          menu.querySelector('[data-act="hide"]').onclick = () => { closeMenuNow(); gear.remove(); topNotice('验证码按钮已隐藏，刷新页面后恢复', 3000); try { sessionStorage.setItem('cat_gear_hidden', '1'); } catch(e) {} };
          setTimeout(() => {
            if (!document.body.contains(menu)) return;
            _catBd = (e2) => {
              const p = e2.composedPath && e2.composedPath();
              if (!p || p.indexOf(menu) < 0) closeMenuNow();
            };
            document.addEventListener('click', _catBd, true);
          }, 0);
        };

        (document.body || document.documentElement).appendChild(gear);
      }

      if (inBlacklist()) { return; }

      try {
        const navEntry = window.performance && window.performance.getEntriesByType && window.performance.getEntriesByType('navigation')[0];
        if (navEntry && navEntry.type === 'reload' && typeof sessionStorage !== 'undefined') {
          sessionStorage.removeItem('cat_gear_hidden');
        }
      } catch(e) {}
      const trigger = cap().captchaTrigger || 'manual';

      const wlToken = (u) => {
        if (!u) return '';
        let s = String(u).trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^[*]+\.?/, '').replace(/^www\./, '');
        s = s.replace(/[*]/g, '').split('/')[0].split('?')[0];
        const m = s.match(/[a-z0-9-]+(\.[a-z0-9-]+)+/i);
        return m ? m[0] : s;
      };
      const inCapWl = (getConfig().captchaWhitelist || []).some(u => { const t = wlToken(u); return t && HOST.toLowerCase().indexOf(t) !== -1; });

      const shouldShowButton = trigger === 'manual' || trigger === 'global' || (trigger === 'whitelist' && inCapWl);
      if (shouldShowButton) mountButton();
      let bootLast = window.location.href;
      if (trigger === 'global' || (trigger === 'whitelist' && inCapWl)) {
        observe(); tick();

        setInterval(() => { if (window.location.href !== bootLast) { bootLast = window.location.href; tick(); } }, 1500, 'captcha-boot-poll');
      }

    })();
  }

  function ncMakeDraggable(el, saveKey, onHold) {
    let startX, startY, startR, startB, dragging = false, holdTimer = 0;
    el.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragging = false;
      startX = e.clientX; startY = e.clientY;
      const rect = el.getBoundingClientRect();
      const winW = window.innerWidth, winH = window.innerHeight;
      startR = winW - rect.right; startB = winH - rect.bottom;
      const onMove = (ev) => {
        const dx = ev.clientX - startX, dy = ev.clientY - startY;
        if (Math.abs(dx) + Math.abs(dy) > 3) { dragging = true; if (holdTimer) { clearTimeout(holdTimer); holdTimer = 0; } }
        el.style.right = Math.max(0, Math.min(winW - 44, startR - dx)) + 'px';
        el.style.bottom = Math.max(0, Math.min(winH - 44, startB - dy)) + 'px';
      };
      const onUp = () => {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
        if (holdTimer) { clearTimeout(holdTimer); holdTimer = 0; }
        if (dragging) {
          el._dragged = true;
          try { GM_setValue(saveKey, { right: parseInt(el.style.right, 10), bottom: parseInt(el.style.bottom, 10) }); } catch (err) {}
        }
      };
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
      if (onHold) holdTimer = setTimeout(() => { holdTimer = 0; if (!dragging) onHold(); }, 600);
    });
  }

  let ncSelThemeApply = null;
  function initSelectionSearch() {
    if (ncSkip('sel')) return;
    if (!getScriptCfg().selectionSearch) {
      dbg('[NetClean] 划词搜索配置关闭（getScriptCfg().selectionSearch=false），跳过初始化');
      return;
    }
    dbg('[NetClean] 划词搜索开始初始化（host=' + HOST + ', url=' + HREF() + '）');

    function ssEngines() {
      const e = getConfig().selSearchEngines;
      return (Array.isArray(e) && e.length) ? e : JSON.parse(JSON.stringify(DEFAULT_SEL_ENGINES));
    }
    function ssTheme() {
      const c = getConfig().selSearchTheme;
      return (c && typeof c === 'object') ? c : { mode: 'dark', opacity: 1, glass: false };
    }
    function ssTransLook() {
      const c = getConfig().selSearchTransLook;
      return (c && typeof c === 'object') ? c : { mode: 'follow', opacity: 1, glass: false };
    }

    function ncApplyTransLook(r) {
      try {
        const lk = ssTransLook();
        const root = r || document.documentElement;
        const KEYS = ['--tr-bg-rgb', '--tr-text', '--tr-border', '--tr-op', '--tr-blur'];
        if (lk.mode === 'dark' || lk.mode === 'light') {
          const p = THEME_PRESETS[lk.mode] || THEME_PRESETS.dark;
          root.style.setProperty('--tr-bg-rgb', p.bg);
          root.style.setProperty('--tr-text', p.text);
          root.style.setProperty('--tr-border', p.border);
          root.style.setProperty('--tr-op', 1 - (lk.opacity != null ? lk.opacity : 0));
          root.style.setProperty('--tr-blur', lk.glass ? '12px' : '0px');
        } else {
          KEYS.forEach(function (k) { try { root.style.removeProperty(k); } catch (e) {} });
        }
      } catch (e) {}
    }
    function ssTrans() {
      const c = getConfig().selSearchTrans;
      return (c && typeof c === 'object') ? c : { engine: 'iciba', auto: false, target: 'zh', deeplKey: '', baiduId: '', baiduKey: '', customUrl: '', customKey: '', proxyUrl: '', forceAutoTarget: true, autoSave: true };
    }
    function active() {
      return ssEngines().filter(e => e && e.enabled).sort((a, b) => (a.order || 0) - (b.order || 0));
    }

    const ICONS = {
      link:        '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M10.6 13.4a1 1 0 0 1 0-1.4l3-3a3 3 0 1 1 4.2 4.2l-1.5 1.5a1 1 0 1 1-1.4-1.4l1.5-1.5a1 1 0 0 0-1.4-1.4l-3 3a1 1 0 0 1-1.4 0Zm2.8-2.8a1 1 0 0 1 0 1.4l-3 3a3 3 0 0 0 4.2 4.2l1.5-1.5a1 1 0 1 1 1.4 1.4l-1.5 1.5a5 5 0 1 1-7.1-7.1l3-3a1 1 0 0 1 1.4 0Z"/></svg>',
      copy:        '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M16 1H4v2h12V1Zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Zm0 16H8V7h11v14Z"/></svg>',
      baidu:       '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#2932e1"/><text x="12" y="17" text-anchor="middle" font-size="14" fill="#fff" font-family="sans-serif" font-weight="bold">百</text></svg>',
      google:      '<svg viewBox="0 0 24 24"><text x="12" y="18" text-anchor="middle" font-size="18" font-weight="bold" fill="#4285F4" font-family="sans-serif">G</text></svg>',
      bing:        '<svg viewBox="0 0 24 24"><path fill="#008373" d="M6 2v14l8 5 5-3-7-4V8L9 6v8l4 2-5 3V2z"/></svg>',
      bilibili:    '<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="15" rx="4" fill="#00aeec"/><text x="12" y="16" text-anchor="middle" font-size="9" fill="#fff" font-family="sans-serif" font-weight="bold">B</text></svg>',
      youtube:     '<svg viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="12" rx="4" fill="#ff0000"/><polygon points="10,9 16,12 10,15" fill="#fff"/></svg>',
      weibo:       '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#e6162d"/><text x="12" y="16" text-anchor="middle" font-size="10" fill="#fff" font-family="sans-serif" font-weight="bold">微</text></svg>',
      wiki:        '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#fff" stroke="#666" stroke-width="1"/><text x="12" y="17" text-anchor="middle" font-size="13" fill="#000" font-family="serif" font-weight="bold">W</text></svg>',
      translate:   '<svg viewBox="0 0 24 24"><rect width="24" height="24" rx="4" fill="#1677ff"/><text x="12" y="17" text-anchor="middle" font-size="12" fill="#fff" font-family="sans-serif">译</text></svg>',
      xiaohongshu: '<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" fill="#ff2442"/><text x="12" y="16" text-anchor="middle" font-size="9" fill="#fff" font-family="sans-serif" font-weight="bold">红</text></svg>'
    };
    const SVG_SAFE_TAGS = new Set(['svg','path','rect','circle','ellipse','line','polyline','polygon','text','g','defs','use','linearGradient','radialGradient','stop','title','desc']);
    const SVG_SAFE_ATTRS = new Set(['viewBox','d','cx','cy','r','rx','ry','x','y','x1','y1','x2','y2','width','height','fill','stroke','stroke-width','stroke-linecap','stroke-linejoin','stroke-dasharray','opacity','transform','points','text-anchor','font-size','font-family','font-weight','fill-opacity','stroke-opacity','gradientUnits','offset','stop-color','stop-opacity','xmlns','href','xlink:href']);
    function sanitizeSvg(html) {
      return html.replace(/<\/?(\w+)([^>]*)>/g, (match, tag, attrs) => {
        if (!SVG_SAFE_TAGS.has(tag.toLowerCase())) return '';
        const cleanAttrs = attrs.replace(/\s([\w:-]+)\s*=\s*"[^"]*"/g, (m, name) => {
          const n = name.toLowerCase();
          if (n.startsWith('on')) return '';
          if (n === 'href' || n === 'xlink:href') {
            const v = m.match(/=\s*"([^"]*)"/);
            if (v && /^\s*javascript:/i.test(v[1])) return '';
          }
          if (!SVG_SAFE_ATTRS.has(n)) return '';
          return m;
        }).replace(/\s([\w:-]+)\s*=\s*'[^']*'/g, (m, name) => {
          const n = name.toLowerCase();
          if (n.startsWith('on')) return '';
          if (!SVG_SAFE_ATTRS.has(n)) return '';
          return m;
        }).replace(/\s([\w:-]+)\s*=\s*[^\s>]+/g, (m, name) => {
          const n = name.toLowerCase();
          if (n.startsWith('on')) return '';
          if (!SVG_SAFE_ATTRS.has(n)) return '';
          return m;
        });
        return '<' + tag + cleanAttrs + (match.endsWith('/>') ? '/>' : '>');
      });
    }
    function renderIcon(val) {
      if (!val) return ICONS.copy;
      if (ICONS[val]) return ICONS[val];
      if (/<svg[\s>]/i.test(val)) return sanitizeSvg(val);
      if (/^https?:\/\//i.test(val) || /^data:image\//i.test(val)) return '<img src="' + val.replace(/"/g, '&quot;') + '" style="width:22px;height:22px;border-radius:6px;object-fit:cover"/>';
      return ICONS.copy;
    }

    const looksLikeURL = s => {
      if (typeof s !== 'string') return false;
      s = s.trim();
      if (!s) return false;

      if (/^[a-z][a-z0-9+.\-]*:\/\//i.test(s)) return true;

      if (/^\[[0-9a-f:]+\](?::\d{2,5})?$/i.test(s)) return true;

      if (/^(?:[a-z0-9\u4e00-\u9fa5](?:[a-z0-9\u4e00-\u9fa5\-]*[a-z0-9\u4e00-\u9fa5])?\.)+[a-z]{2,}(?::\d{2,5})?(?:\/|$)/i.test(s)) return true;

      if (/^\d{1,3}(?:\.\d{1,3}){3}(?::\d{2,5})?(?:\/|$)/.test(s)) return true;
      return false;
    };
    const normalizeURL = s => /^[a-z][a-z0-9+.\-]*:\/\//i.test(s.trim()) ? s.trim() : 'https://' + s.trim();

    const THEME_PRESETS = {
      dark:  { bg: '42,42,46',    text: '#fff', hover: '255,255,255', hop: '.18', border: 'transparent' },
      light: { bg: '255,255,255', text: '#333', hover: '0,0,0',      hop: '.06', border: 'rgba(0,0,0,.08)' }
    };
    function resolveTheme(mode) {
      if (mode === 'auto') return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      if (mode === 'time') return ncThemeByTime();
      return THEME_PRESETS[mode] ? mode : 'dark';
    }

    function ncApplySelThemeToHost(el) {
      if (!el || !el.style) return;
      const t = ssTheme();
      const p = THEME_PRESETS[resolveTheme(t.mode || 'dark')] || THEME_PRESETS.dark;
      el.style.setProperty('--sh-bg-rgb', p.bg);
      el.style.setProperty('--sh-text', p.text);
      el.style.setProperty('--sh-hover-rgb', p.hover);
      el.style.setProperty('--sh-hover-op', p.hop);
      el.style.setProperty('--sh-opacity', 1 - (t.opacity != null ? t.opacity : 0));
      el.style.setProperty('--sh-blur', t.glass ? '12px' : '0px');
      el.style.setProperty('--sh-border', p.border);
      ncApplyTransLook(el);
    }
    function applyTheme() {
      ncApplySelThemeToHost(document.documentElement);

      try { if (bar) ncApplySelThemeToHost(bar); } catch (e) {}
      try { if (transPanel) ncApplySelThemeToHost(transPanel); } catch (e) {}

      try { ncSelThemeTimeSync(); } catch (e) {}
    }
    ncSelThemeApply = applyTheme;

    let bar = null, lastText = '', lastRAF = 0, barShownAt = 0;
    let _ncSelTouching = false, _ncSelLastTouchEnd = 0;
    const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const removeBar = () => {
      if (!bar) return;

      bar.classList.remove('sh-show'); bar.classList.add('sh-hide');
      bar.style.opacity = '0';
      bar.style.transform = 'translateX(-50%) translateY(4px) scale(.98)';
      const dead = bar; bar = null; lastText = '';
      setTimeout(() => dead.remove(), 180);
    };
    const toast = t => {
      const old = document.querySelector('.sh-toast'); if (old) old.remove();
      const d = document.createElement('div');
      d.className = 'sh-toast'; d.textContent = t;

      d.style.cssText =
        'position:fixed;left:50%;bottom:80px;' +
        'background:rgba(0,0,0,.78);color:#fff;' +
        'padding:8px 18px;border-radius:20px;' +
        'z-index:2147483647;font-size:14px;' +
        'opacity:0;transform:translateX(-50%) translateY(8px);' +
        'transition:opacity .2s,transform .25s';
      document.body.appendChild(d);
      requestAnimationFrame(() => {
        d.classList.add('sh-show');
        d.style.opacity = '1';
        d.style.transform = 'translateX(-50%) translateY(0)';
      });
      setTimeout(() => {
        d.classList.remove('sh-show');
        d.style.opacity = '0';
        d.style.transform = 'translateX(-50%) translateY(8px)';
        setTimeout(() => d.remove(), 250);
      }, 1400);
    };
    const copy = t => {
      try { GM_setClipboard(t); } catch (e) { try { navigator.clipboard.writeText(t).catch(() => {}); } catch (_) {} }
      toast('已复制');
    };
    const exec = (e, t) => {
      if (e.action === 'copy') return copy(t);
      const url = e.onlyURL ? normalizeURL(t) : (e.url || '').replace('{keyword}', encodeURIComponent(t));
      if (!url) return;
      try { window.open(url, '_blank'); } catch (_) { location.href = url; }
    };

    const SKIP_INPUT_TYPES = /^(?:password|hidden|button|submit|reset|file|image|color|range|checkbox|radio)$/i;
    function toRectObj(r) {
      return { left: r.left, top: r.top, right: r.right, bottom: r.bottom, width: r.width, height: r.height };
    }
    function eventPointRect(e) {

      let x, y;
      if (e && e.changedTouches && e.changedTouches.length) {
        x = e.changedTouches[0].clientX; y = e.changedTouches[0].clientY;
      } else if (e && e.clientX != null) {
        x = e.clientX; y = e.clientY;
      }
      if (x == null || y == null) return null;
      return { left: x, top: y, right: x, bottom: y, width: 0, height: 0, fromEvent: true };
    }

    function ncWordSegmentFor(text, start, end) {
      try {
        if (!text || typeof Intl === 'undefined' || !Intl.Segmenter) return null;
        if (start == null || end == null || start < 0 || start > end || end > text.length) return null;
        if (end - start > 12) return null;
        var seg = new Intl.Segmenter(undefined, { granularity: 'word' });
        var parts = seg.segment(text);
        for (var it = parts[Symbol.iterator](), cur = it.next(); !cur.done; cur = it.next()) {
          var s = cur.value;
          if (!s.isWordLike) continue;
          var a = s.index, b = s.index + s.segment.length;
          if (start >= a && end <= b && (b - a) > (end - start)) return [a, b];
        }
      } catch (e) {}
      return null;
    }
    function readSelection(e) {
      const sel = window.getSelection();
      let text = '';
      if (sel && sel.rangeCount) text = sel.toString().trim();

      const ae = document.activeElement;
      if ((!text || text.length === 0) && ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA') && ae.isConnected && !ae.disabled && ae.readOnly !== true) {
        const t = (ae.type || 'text').toLowerCase();
        if (!SKIP_INPUT_TYPES.test(t) && ae.selectionStart != null && ae.selectionEnd != null) {
          const s = ae.selectionStart, en = ae.selectionEnd;
          if (s !== en) {
            const v = ae.value.substring(s, en).trim();
            if (v) {
              const r = ae.getBoundingClientRect();
              return { text: v, rect: { left: r.left, top: r.bottom, right: r.right, bottom: r.bottom, width: r.width, height: 0 } };
            } else {
              dbg('[NetClean] readSelection: INPUT/TEXTAREA 内 selectionStart===selectionEnd, ae=' + ae.tagName + (ae.id ? '#' + ae.id : ''));
            }
          }
        }
      }

      if (!text) {
        dbg('[NetClean] readSelection: sel 为空 (rangeCount=' + (sel ? sel.rangeCount : 'null') +
            ', ae=' + (ae && ae.tagName) + (ae && ae.id ? '#' + ae.id : '') + ')，返回 null');
        return null;
      }
      if (text.length > 2000) {
        dbg('[NetClean] readSelection: text 超过 2000 字符上限 (' + text.length + ')，返回 null');
        return null;
      }

      try {
        if (sel && sel.rangeCount && text.length <= 12) {
          var _rg = sel.getRangeAt(0);
          if (_rg && _rg.startContainer === _rg.endContainer && _rg.startContainer.nodeType === 3) {
            var _node = _rg.startContainer;
            var _exp = ncWordSegmentFor(_node.data, _rg.startOffset, _rg.endOffset);
            if (_exp) { _rg.setStart(_node, _exp[0]); _rg.setEnd(_node, _exp[1]); text = sel.toString().trim(); }
          }
        }
      } catch (e) {}

      if (sel && sel.rangeCount) {
        const range = sel.getRangeAt(0);

        const br = range.getBoundingClientRect();
        if (br && (br.width > 0 || br.height > 0)) return { text, rect: toRectObj(br) };

        try {
          const rects = range.getClientRects();
          if (rects && rects.length) {

            let best = null;
            for (let i = 0; i < rects.length; i++) {
              const cr = rects[i];
              if (!cr || (!cr.width && !cr.height)) continue;
              if (!best || cr.width * cr.height > best.width * best.height) best = cr;
            }
            if (best) return { text, rect: toRectObj(best) };
          }
        } catch (_) {}

        try {
          const sample = text.slice(0, 30);
          let node = range.startContainer;
          let eln = node && node.nodeType === 1 ? node : (node && node.parentElement);
          let guard = 0;
          while (eln && guard < 6 && eln !== document.body && eln !== document.documentElement) {
            const er = eln.getBoundingClientRect();
            if (er && (er.width > 0 || er.height > 0) && eln.textContent && eln.textContent.includes(sample)) {
              return { text, rect: toRectObj(er) };
            }
            eln = eln.parentElement;
            guard++;
          }
        } catch (_) {}
      }

      const evRect = eventPointRect(e);
      if (evRect) return { text, rect: evRect };

      dbg('[NetClean] readSelection: text 拿到但所有定位失败 (text="' + text.slice(0, 24) + (text.length > 24 ? '…' : '') +
          '", hasEventRect=' + !!evRect + ')，返回 null');
      return null;
    }
    function readCurrentSelection() { return readSelection(null); }
    function placeBar(rect) {
      if (!bar || !rect) return;
      const h = bar.offsetHeight;
      const vh = window.innerHeight;

      let T = rect.bottom + 8;
      if (T + h > vh - 10) T = rect.top - h - 8;
      T = Math.max(10, T);

      const centerX = rect.width > 0 ? rect.left + rect.width / 2 : rect.left;

      const _vwBar = (document.documentElement && document.documentElement.clientWidth) || window.innerWidth || 0;
      const _cxBar = ncClampBarX(centerX, bar.offsetWidth || 0, _vwBar, 8);
      bar.style.left = _cxBar + 'px';
      bar.style.top  = T + 'px';
      bar.style.transform = 'translateX(-50%)';
    }
    function showBar(text, rect) {
      removeBar();
      if (!text) return;
      const alwaysOpen = getScriptCfg().selSearchAlwaysShowOpenLink;
      const nodes = active().filter(e => {
        if (e.onlyURL && e.id === 'open' && alwaysOpen) return true;
        return !(e.onlyURL && !looksLikeURL(text));
      });
      if (!nodes.length) return;
      bar = document.createElement('div');
      bar.id = 'sh-bar';
      const _bsr = shMount(bar, '');
      const frag = document.createDocumentFragment();

      if (getScriptCfg().selSearchAlwaysShowOpenLink && !nodes.some(e => e.id === 'open')) {
        const openEng = ssEngines().find(e => e.id === 'open');
        if (openEng) nodes.unshift(Object.assign({}, openEng, { enabled: true }));
      }
      nodes.forEach(e => {
        const b = document.createElement('div');
        b.className = 'sh-btn'; b.title = e.name;

        b.setAttribute('tabindex', '0');
        b.setAttribute('role', 'button');
        b.setAttribute('aria-label', e.name);
        b.innerHTML = renderIcon(e.icon);
        b.onclick = ev => { ev.stopPropagation(); exec(e, text); removeBar(); };
        b.addEventListener('keydown', ev => {
          if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); ev.stopPropagation(); exec(e, text); removeBar(); }
        });
        frag.appendChild(b);
      });
      if (getScriptCfg().selSearchShowTranslate) {
        const tb = document.createElement('div');
        tb.className = 'sh-btn'; tb.title = '翻译';
        tb.setAttribute('tabindex', '0');
        tb.setAttribute('role', 'button');
        tb.setAttribute('aria-label', '翻译');
        tb.innerHTML = ICONS.translate;

        let _transPending = false;
        const _transRun = () => {
          if (_transPending) return;
          _transPending = true;
          tb.style.opacity = '.5';
          tb.style.cursor = 'default';
          try { doTranslateAndShow(text, rect); } finally {
            setTimeout(() => { _transPending = false; tb.style.opacity = ''; tb.style.cursor = ''; }, 1200);
          }
        };
        tb.onclick = ev => { ev.stopPropagation(); _transRun(); };
        tb.addEventListener('keydown', ev => {
          if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); ev.stopPropagation(); _transRun(); }
        });
        frag.appendChild(tb);
      }
      _bsr.appendChild(frag);

      bar.style.cssText =
        'position:fixed;' +
        'z-index:2147483647;' +
        'pointer-events:auto;' +
        'top:0;left:0;' +
        'display:flex;align-items:center;' +
        'flex-wrap:wrap;' +
        'max-width:min(420px,calc(100vw - 16px));' +
        '-webkit-touch-callout:none;' +
        'user-select:none;' +
        'gap:6px;' +
        'padding:8px;' +
        'background:rgba(var(--sh-bg-rgb),var(--sh-opacity));' +
        'border:1px solid var(--sh-border);' +
        'border-radius:14px;' +
        'box-shadow:0 6px 22px rgba(0,0,0,.22);' +
        'font-size:13px;' +
        'color:var(--sh-text);' +
        'opacity:0;' +
        'transform:translateY(6px) scale(.96);' +
        'transition:opacity .12s ease,transform .16s cubic-bezier(.25,.8,.25,1);' +
        'will-change:opacity,transform;' +
        '-webkit-backdrop-filter:blur(var(--sh-blur));' +
        'backdrop-filter:blur(var(--sh-blur))';

      try { ncApplySelThemeToHost(bar); } catch (e) {}
      (document.documentElement || document.body).appendChild(bar);
      placeBar(rect);

      requestAnimationFrame(() => {
        bar.classList.add('sh-show');
        bar.style.opacity = '1';
        bar.style.transform = 'translateX(-50%) translateY(0) scale(1)';
      });
    }

    const ICON_SPK = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>';
    let transPanel = null;
    function removeTransPanel() {
      if (!transPanel) return;

      transPanel.classList.remove('sh-show');
      transPanel.style.opacity = '0';
      transPanel.style.transform = 'translateX(-50%) translateY(6px)';
      const dead = transPanel; transPanel = null;
      setTimeout(() => dead.remove(), 200);
    }
    function showTransPanel(rect, html) {
      removeTransPanel();
      transPanel = document.createElement('div');
      transPanel.id = 'sh-trans';
      const _tsr = shMount(transPanel, html);

      transPanel.style.cssText =
        'position:fixed;' +
        'z-index:2147483646;' +
        'pointer-events:auto;' +
        'top:0;left:0;' +
        'min-width:min(280px,calc(100vw - 16px));max-width:min(420px,calc(100vw - 16px));' +

        'background:rgba(var(--tr-bg-rgb,var(--sh-bg-rgb)),var(--tr-op,var(--sh-opacity)));' +
        'border:1px solid var(--tr-border,var(--sh-border));' +
        'border-radius:14px;' +
        'box-shadow:0 8px 28px rgba(0,0,0,.25);' +
        'color:var(--tr-text,var(--sh-text));' +
        'opacity:0;' +
        'transform:translateX(-50%) translateY(6px);' +
        'transition:opacity .15s,transform .2s cubic-bezier(.25,.8,.25,1);' +
        '-webkit-backdrop-filter:blur(var(--sh-blur));' +
        'backdrop-filter:blur(var(--sh-blur));' +
        'overflow:hidden';

      try { ncApplySelThemeToHost(transPanel); } catch (e) {}
      (document.documentElement || document.body).appendChild(transPanel);
      const h = transPanel.offsetHeight;

      let T = rect.bottom + 4;
      if (T + h > window.innerHeight - 10) T = rect.top - h - 4;
      T = Math.max(10, T);

      const _vwTrans = (document.documentElement && document.documentElement.clientWidth) || window.innerWidth || 0;
      transPanel.style.left = ncClampBarX(rect.left + rect.width / 2, transPanel.offsetWidth || 0, _vwTrans, 8) + 'px';
      transPanel.style.top = T + 'px';

      requestAnimationFrame(() => {
        transPanel.classList.add('sh-show');
        transPanel.style.opacity = '1';
        transPanel.style.transform = 'translateX(-50%) translateY(0)';
      });
      _tsr.querySelectorAll('.sh-tr-speak').forEach(el => {
        el.onclick = ev => { ev.stopPropagation(); playAudio(el.dataset.audio, el.dataset.word, el.dataset.lang); };
      });
      _tsr.querySelectorAll('.sh-tr-suggest').forEach(el => {
        el.onclick = ev => { ev.stopPropagation(); removeTransPanel(); doTranslateAndShow(el.textContent, rect); };
      });

      _tsr.querySelectorAll('.sh-tr-more').forEach(el => {
        el.onclick = ev => {
          ev.stopPropagation();
          const box = el.closest('.sh-tr-src, .sh-tr-trans-wrap');
          if (!box) return;
          const open = box.classList.toggle('sh-tr-open');
          el.textContent = open ? (el.dataset.less || '') : (el.dataset.more || '');
          try {
            const r = transPanel.getBoundingClientRect();
            const over = r.bottom - (window.innerHeight - 10);
            if (over > 0) transPanel.style.top = Math.max(10, (parseFloat(transPanel.style.top) || 0) - over) + 'px';
          } catch (e) {}
        };
      });
    }
    function repositionTransPanel(rect) {
      if (!transPanel) return;
      const h = transPanel.offsetHeight;

      let T = rect.bottom + 4;
      if (T + h > window.innerHeight - 10) T = rect.top - h - 4;
      T = Math.max(10, T);
      transPanel.style.top = T + 'px';
    }
    function detectLang(text) {
      if (/[\u3400-\u9fff]/.test(text)) return 'zh';
      if (/[a-zA-Z]/.test(text)) return 'en';
      return 'other';
    }
    function gmFetch(url, opts = {}) {
      const TR = ssTrans();
      if (TR.proxyUrl) {
        if (/\{url\}|\{u\}/.test(TR.proxyUrl)) {
          url = TR.proxyUrl.replace(/\{u\}/g, encodeURIComponent(url));
        } else if (/[?&]url=($|&)/.test(TR.proxyUrl)) {
          url = TR.proxyUrl + encodeURIComponent(url);
        } else {
          url = TR.proxyUrl + (TR.proxyUrl.includes('?') ? '&' : '?') + 'url=' + encodeURIComponent(url);
        }
      }
      return new Promise((resolve, reject) => {
        try { ncNetLog(url, 'translate'); } catch (e) {}
        GM_xmlhttpRequest({
          method: opts.method || 'GET', url,
          headers: opts.headers || {}, data: opts.data, timeout: 15000,
          onload: r => {
            try { resolve(JSON.parse(r.responseText)); }
            catch (_) { reject(new Error(TR.proxyUrl ? '代理返回非 JSON' : '返回非 JSON')); }
          },
          onerror: () => reject(new Error(TR.proxyUrl ? '代理/网络错误' : '网络错误')),
          ontimeout: () => reject(new Error('超时'))
        });
      });
    }

    async function googleTranslate(text, target) {
      const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=' + target + '&dt=t&dt=bd&q=' + encodeURIComponent(text);
      const data = await gmFetch(url);
      const families = [];
      (data[1] || []).forEach(g => {
        if (!Array.isArray(g)) return;
        const pos = g[0] || '';
        const terms = (g[1] || []).filter(Boolean);
        const rev = (g[2] || []).map(r => Array.isArray(r) ? r[0] : r).filter(Boolean);
        if (pos || terms.length) families.push({ pos, terms, rev });
      });
      return { text: (data[0] || []).map(s => s[0] || '').join(''), from: data[2] || '', families };
    }

    async function myMemoryTranslate(text, target) {
      const from = detectLang(text) === 'zh' ? 'zh' : 'en';
      const to = target || (from === 'zh' ? 'en' : 'zh');
      if (from === to) throw new Error('源语言与目标语言相同');
      const data = await gmFetch('https://api.mymemory.translated.net/get?q=' + encodeURIComponent(text) + '&langpair=' + from + '|' + to);
      const txt = (data && data.responseData && data.responseData.translatedText) || '';
      if (!txt || /MYMEMORY WARNING/i.test(txt)) throw new Error('MyMemory 无结果（额度或语言对不支持）');

      const candidates = (data.matches || [])
        .filter(m => m && m.translation && m.translation !== txt)
        .slice(0, 4)
        .map(m => ({ t: m.translation, q: m.match, by: m['created-by'] || m.createdBy || m.subject || '' }));
      return { text: txt, from: from, candidates };
    }

    function firstFulfilled(promises) {
      return new Promise((resolve, reject) => {
        const errs = []; let pending = promises.length;
        if (!pending) { reject(new Error('无可用兜底引擎')); return; }
        promises.forEach((p, i) => Promise.resolve(p).then(resolve, e => {
          errs[i] = e || new Error('网络错误');
          if (--pending === 0) reject(errs.find(Boolean));
        }));
      });
    }
    function translateRace(text, target) {
      return firstFulfilled([googleTranslate(text, target), myMemoryTranslate(text, target)]);
    }
    async function icibaLookup(word) {
      if (!word || !word.trim()) return null;
      const w = word.trim();
      const now = Date.now();
      const hashKey = '7ece94d9f9c202b0d2ec557dg4r9bc';
      const hashMessage = '/dictionary/word/query/web61000006' + now + w + hashKey;
      const signature = md5hex(hashMessage);
      const query = 'client=6&key=1000006&timestamp=' + now + '&word=' + encodeURIComponent(w) + '&signature=' + signature;
      const apiUrl = 'https://dict.iciba.com/dictionary/word/query/web?' + query;
      let data;

      try { data = await gmFetch(apiUrl); } catch (e) { throw (e || new Error('网络错误')); }
      if (!data || data.status !== 1 || !data.message) return null;
      const msg = data.message;
      if ('baesInfo' in msg) { msg.baseInfo = msg.baesInfo; delete msg.baesInfo; }
      if ('bidce' in msg) { msg.bidec = msg.bidce; delete msg.bidce; }
      const result = { word: w, isZh: false, phonetics: [], families: [], chineseDefs: [], pinyin: '', suggest: [], translateResult: '', translateMsg: '' };
      const bi = msg.baseInfo;
      if (bi) {
        if (bi.translate_result) { result.translateResult = bi.translate_result; result.translateMsg = (bi.translate_msg || '').replace(/。$/, ''); }
        if (Array.isArray(bi.suggest)) result.suggest = bi.suggest.map(s => s.key || s).filter(Boolean);
        const symbols = bi.symbols || [];
        symbols.forEach(sym => {
          const isCN = 'word_symbol' in sym;
          if (isCN) {
            result.isZh = true;
            result.pinyin = String(sym.word_symbol || '').replace(/[\[\]]/g, '').trim();
            if (sym.symbol_mp3) result.phonetics.push({ text: result.pinyin, audio: sym.symbol_mp3, label: '拼' });
          } else {
            if (sym.ph_en) result.phonetics.push({ text: sym.ph_en, audio: sym.ph_en_mp3 || '', label: '英' });
            if (sym.ph_am) result.phonetics.push({ text: sym.ph_am, audio: sym.ph_am_mp3 || '', label: '美' });
            if (!sym.ph_en && !sym.ph_am && sym.ph_tts_mp3) result.phonetics.push({ text: sym.ph_other || '', audio: sym.ph_tts_mp3, label: 'TTS' });
          }
          (sym.parts || []).forEach(part => {
            const pos = part.part || '';
            const means = (part.means || []).map(m => typeof m === 'string' ? m : (m.word_mean || m.text || '')).filter(Boolean);
            if (pos || means.length) result.families.push({ pos, means });
          });
        });
      }
      if (msg.chinese) {
        result.isZh = true;
        if (msg.chinese.zi && msg.chinese.zi.length) {
          msg.chinese.zi.forEach(z => { const def = (z.hanzi || '') + (z.pinyin ? ' ' + z.pinyin : '') + (z.jieshi ? ' ' + z.jieshi : ''); if (z.jieshi) result.chineseDefs.push(def.trim()); });
        }
        if (msg.chinese.ci && msg.chinese.ci.ciyi) {
          const ciyi = typeof msg.chinese.ci.ciyi === 'string' ? [msg.chinese.ci.ciyi] : msg.chinese.ci.ciyi;
          ciyi.forEach(c => { if (typeof c === 'string' && c.trim()) result.chineseDefs.push(c.trim()); });
        }
      }
      if (result.phonetics.length || result.families.length || result.chineseDefs.length || result.translateResult) return result;
      return null;
    }
    async function freeDictLookup(word) {
      if (!word || !/^[a-zA-Z\s'-]+$/.test(word)) return null;
      const url = 'https://api.dictionaryapi.dev/api/v2/entries/en/' + encodeURIComponent(word.trim());
      const data = await gmFetch(url);
      if (!Array.isArray(data) || !data[0]) return null;
      const entry = data[0];
      const result = { word: entry.word || word, phonetics: [], families: [], audio: '' };
      (entry.phonetics || []).forEach(p => {
        const text = (p.text || '').replace(/^\/|\/$/g, '');
        if (text) result.phonetics.push({ text, audio: p.audio || '' });
        if (p.audio && !result.audio) result.audio = p.audio;
      });
      (entry.meanings || []).forEach(m => {
        const pos = m.partOfSpeech || '';
        const defs = (m.definitions || []).map(d => ({ text: d.definition || '', example: d.example || '' })).filter(d => d.text);
        if (pos || defs.length) result.families.push({ pos, defs });
      });
      return result.families.length ? result : null;
    }
    async function deepLTranslate(text, target, key) {
      if (!key) throw new Error('请在设置中填写 DeepL API 密钥');
      const data = await gmFetch('https://api-free.deepl.com/v2/translate', {
        method: 'POST',
        headers: { 'Authorization': 'DeepL-Auth-Key ' + key, 'Content-Type': NC_JSON },
        data: JSON.stringify({ text: [text], target_lang: (target || 'zh').toUpperCase() })
      });
      return { text: (data && data.translations && data.translations[0] && data.translations[0].text) || '', from: (data && data.translations && data.translations[0] && data.translations[0].detected_source_language) || '' };
    }
    async function baiduTranslate(text, target, appId, key) {
      if (!appId || !key) throw new Error('请在设置中填写百度翻译 AppID 和密钥');
      const salt = Date.now().toString();
      const sign = md5hex(appId + text + salt + key);
      const url = 'https://fanyi-api.baidu.com/api/trans/vip/translate?q=' + encodeURIComponent(text)
        + '&from=auto&to=' + target + '&appid=' + appId + '&salt=' + salt + '&sign=' + sign;
      const data = await gmFetch(url);
      if (data.error_code) throw new Error('百度翻译错误 ' + data.error_code);
      return { text: (data.trans_result || []).map(r => r.dst).join('\n'), from: '' };
    }
    async function baiduDictLookup(word, appId, key) {
      if (!appId || !key) return null;
      try {
        const salt = Date.now().toString();
        const sign = md5hex(appId + word + salt + key);
        const url = 'https://fanyi-api.baidu.com/api/trans/vip/translate?q=' + encodeURIComponent(word)
          + '&from=zh&to=en&appid=' + appId + '&salt=' + salt + '&sign=' + sign + '&action=1';
        const data = await gmFetch(url);

        if (!data) throw new Error('百度词典请求失败（网络）');
        if (data.error_code) throw new Error('百度词典错误 ' + data.error_code + (data.error_msg ? '：' + data.error_msg : ''));
        const result = { pinyin: '', en: [], zh: [] };
        const dr = data.dict_result || {};
        try {
          const sym = (dr.simple_means && (dr.simple_means.word_symbol || dr.simple_means.symbols && dr.simple_means.symbols[0] && dr.simple_means.symbols[0].word_symbol)) || '';
          result.pinyin = String(sym).replace(/[\[\]]/g, '').trim();
          result.pinyin = (result.pinyin.match(/[a-zA-Z\u00C0-\u024F\u1E00-\u1EFF'\u0301\u0300\u0303]+/g) || []).join(' ').trim() || result.pinyin;
        } catch (e) {}
        if (Array.isArray(data.trans_result)) {
          data.trans_result.forEach(r => { String(r.dst || '').split(/[;,；，]/).forEach(s => { s = s.trim(); if (s) result.en.push(s); }); });
        }
        if (!result.en.length) {
          try {
            const means = (dr.simple_means && dr.simple_means.means) || [];
            means.forEach(m => { const t = (m.word_mean || m.text || m.word_cont || m.word_third || '').trim(); if (t) result.en.push(t); });
          } catch (e) {}
        }
        const pushZh = (v, depth) => {
          if (!v || depth > 5) return;
          if (Array.isArray(v)) v.forEach(item => pushZh(item, depth + 1));
          else if (typeof v === 'object') {
            if (v.mean_mean) result.zh.push(String(v.mean_mean).trim());
            else if (v.word_mean && !result.zh.includes(String(v.word_mean).trim())) result.zh.push(String(v.word_mean).trim());
            else if (v.text && !v.word_symbol) result.zh.push(String(v.text).trim());
            else if (v.cont) result.zh.push(String(v.cont).trim());
            else if (v.value && typeof v.value === 'string') result.zh.push(v.value.trim());
            for (const k of Object.keys(v)) {
              if (k === 'word_symbol' || k === 'ph_en' || k === 'ph_am' || k === 'parts') continue;
              const sub = v[k];
              if (Array.isArray(sub) || (typeof sub === 'object' && sub !== null)) pushZh(sub, depth + 1);
            }
          } else if (typeof v === 'string') {
            const s = v.trim();
            if (s.length > 1 && !/^[a-zA-Z\s'\u00C0-\u024F\u1E00-\u1EFF]+$/.test(s)) result.zh.push(s);
          }
        };
        try { pushZh(dr.edict, 0); } catch (e) {}
        try { pushZh(dr.zh_means, 0); } catch (e) {}
        try { pushZh(dr.means, 0); } catch (e) {}
        try { pushZh(dr.simple_means && dr.simple_means.means, 0); } catch (e) {}
        result.en = Array.from(new Set(result.en.map(s => s.replace(/\s+/g, ' ').trim()).filter(Boolean)));
        result.zh = Array.from(new Set(result.zh.map(s => s.replace(/\s+/g, ' ').trim()).filter(Boolean))).slice(0, 5);
        return (result.pinyin || result.en.length || result.zh.length) ? result : null;
      } catch (e) { throw (e || new Error('百度词典请求失败')); }
    }
    async function customTranslate(text, target, url, key) {
      if (!url) throw new Error('请在设置中填写自定义 API 地址');
      if (!/^https:\/\//i.test(url)) throw new Error('自定义 API 地址必须以 https:// 开头');
      const fullUrl = url.replace(/\{q\}/g, encodeURIComponent(text)).replace(/\{tl\}/g, target).replace(/\{key\}/g, encodeURIComponent(key || ''));
      const data = await gmFetch(fullUrl, { headers: key ? { 'Authorization': 'Bearer ' + key } : {} });
      return { text: data.translation || data.text || data.translated || (typeof data.data === 'string' ? data.data : JSON.stringify(data).slice(0, 500)), from: '' };
    }
    function md5hex(str) {
      function ad(x,y){var l=(x&0xffff)+(y&0xffff),m=(x>>16)+(y>>16)+(l>>16);return(m<<16)|(l&0xffff);}
      function rl(n,c){return(n<<c)|(n>>>(32-c));}
      function cm(q,a,b,x,s,t){return ad(rl(ad(ad(a,q),ad(x,t)),s),b);}
      function ff(a,b,c,d,x,s,t){return cm((b&c)|(~b&d),a,b,x,s,t);}
      function gg(a,b,c,d,x,s,t){return cm((b&d)|(c&~d),a,b,x,s,t);}
      function hh(a,b,c,d,x,s,t){return cm(b^c^d,a,b,x,s,t);}
      function ii(a,b,c,d,x,s,t){return cm(c^(b|~d),a,b,x,s,t);}
      var s=unescape(encodeURIComponent(str)),x=[],i;
      x[(s.length>>2)-1]=undefined;for(i=0;i<x.length;i++)x[i]=0;
      for(i=0;i<s.length*8;i+=8)x[i>>5]|=(s.charCodeAt(i/8)&0xff)<<i%32;
      var len=s.length*8;x[len>>5]|=0x80<<len%32;x[(((len+64)>>>9)<<4)+14]=len;
      var a=1732584193,b=-271733879,c=-1732584194,d=271733878;
      for(i=0;i<x.length;i+=16){var oa=a,ob=b,oc=c,od=d;
        a=ff(a,b,c,d,x[i],7,-680876936);d=ff(d,a,b,c,x[i+1],12,-389564586);c=ff(c,d,a,b,x[i+2],17,606105819);b=ff(b,c,d,a,x[i+3],22,-1044525330);
        a=ff(a,b,c,d,x[i+4],7,-176418897);d=ff(d,a,b,c,x[i+5],12,1200080426);c=ff(c,d,a,b,x[i+6],17,-1473231341);b=ff(b,c,d,a,x[i+7],22,-45705983);
        a=ff(a,b,c,d,x[i+8],7,1770035416);d=ff(d,a,b,c,x[i+9],12,-1958414417);c=ff(c,d,a,b,x[i+10],17,-42063);b=ff(b,c,d,a,x[i+11],22,-1990404162);
        a=ff(a,b,c,d,x[i+12],7,1804603682);d=ff(d,a,b,c,x[i+13],12,-40341101);c=ff(c,d,a,b,x[i+14],17,-1502002290);b=ff(b,c,d,a,x[i+15],22,1236535329);
        a=gg(a,b,c,d,x[i+1],5,-165796510);d=gg(d,a,b,c,x[i+6],9,-1069501632);c=gg(c,d,a,b,x[i+11],14,643717713);b=gg(b,c,d,a,x[i],20,-373897302);
        a=gg(a,b,c,d,x[i+5],5,-701558691);d=gg(d,a,b,c,x[i+10],9,38016083);c=gg(c,d,a,b,x[i+15],14,-660478335);b=gg(b,c,d,a,x[i+4],20,-405537848);
        a=gg(a,b,c,d,x[i+9],5,568446438);d=gg(d,a,b,c,x[i+14],9,-1019803690);c=gg(c,d,a,b,x[i+3],14,-187363961);b=gg(b,c,d,a,x[i+8],20,1163531501);
        a=gg(a,b,c,d,x[i+13],5,-1444681467);d=gg(d,a,b,c,x[i+2],9,-51403784);c=gg(c,d,a,b,x[i+7],14,1735328473);b=gg(b,c,d,a,x[i+12],20,-1926607734);
        a=hh(a,b,c,d,x[i+5],4,-378558);d=hh(d,a,b,c,x[i+8],11,-2022574463);c=hh(c,d,a,b,x[i+11],16,1839030562);b=hh(b,c,d,a,x[i+14],23,-35309556);
        a=hh(a,b,c,d,x[i+1],4,-1530992060);d=hh(d,a,b,c,x[i+4],11,1272893353);c=hh(c,d,a,b,x[i+7],16,-155497632);b=hh(b,c,d,a,x[i+10],23,-1094730640);
        a=hh(a,b,c,d,x[i+13],4,681279174);d=hh(d,a,b,c,x[i],11,-358537222);c=hh(c,d,a,b,x[i+3],16,-722521979);b=hh(b,c,d,a,x[i+6],23,76029189);
        a=hh(a,b,c,d,x[i+9],4,-640364487);d=hh(d,a,b,c,x[i+12],11,-421815835);c=hh(c,d,a,b,x[i+15],16,530742520);b=hh(b,c,d,a,x[i+2],23,-995338651);
        a=ii(a,b,c,d,x[i],6,-198630844);d=ii(d,a,b,c,x[i+7],10,1126891415);c=ii(c,d,a,b,x[i+14],15,-1416354905);b=ii(b,c,d,a,x[i+5],21,-57434055);
        a=ii(a,b,c,d,x[i+12],6,1700485571);d=ii(d,a,b,c,x[i+3],10,-1894986606);c=ii(c,d,a,b,x[i+10],15,-1051523);b=ii(b,c,d,a,x[i+1],21,-2054922799);
        a=ii(a,b,c,d,x[i+8],6,1873313359);d=ii(d,a,b,c,x[i+15],10,-30611744);c=ii(c,d,a,b,x[i+6],15,-1560198380);b=ii(b,c,d,a,x[i+13],21,1309151649);
        a=ii(a,b,c,d,x[i+4],6,-145523070);d=ii(d,a,b,c,x[i+11],10,-1120210379);c=ii(c,d,a,b,x[i+2],15,718787259);b=ii(b,c,d,a,x[i+9],21,-343485551);
        a=ad(a,oa);b=ad(b,ob);c=ad(c,oc);d=ad(d,od);
      }
      var h='',t='0123456789abcdef';
      [a,b,c,d].forEach(function(v){for(var j=0;j<4;j++){var by=(v>>>(j*8))&0xff;h+=t.charAt((by>>>4)&0xf)+t.charAt(by&0xf);}});
      return h;
    }
    function speak(text, lang) {
      try { if (window.speechSynthesis) { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = lang || 'en-US'; u.rate = 0.9; speechSynthesis.speak(u); return true; } } catch (_) {}
      return false;
    }
    function playAudio(url, word, lang) {
      if (url) { try { const a = new Audio(url); a.play().catch(() => speak(word, lang)); return; } catch (_) {} }
      if (word) speak(word, lang);
    }

    const TR_HEAD = '<div class="sh-tr-head"><span class="sh-tr-word">';
    function headWord(s) {
      const t = String(s == null ? '' : s);
      return t.length > 40 ? t.slice(0, 40) + '…' : t;
    }
    function srcBlock(src) {
      if (!src || src.length <= 120) return '';
      return '<div class="sh-tr-src"><div class="sh-tr-src-label">' + esc(t('sel.srcLabel')) + '</div>'
        + '<div class="sh-tr-src-text">' + esc(src) + '</div>'
        + '<button type="button" class="sh-tr-more" data-more="' + esc(t('sel.expandSrc')) + '" data-less="' + esc(t('sel.collapseSrc')) + '">' + esc(t('sel.expandSrc')) + '</button></div>';
    }
    function renderDict(d) {
      let html = TR_HEAD + esc(headWord(d.word)) + '</span>';
      if (d.phonetics.length) {
        d.phonetics.forEach((p, i) => {
          html += '<span class="sh-tr-speak" data-audio="' + esc(p.audio) + '" data-word="' + esc(d.word) + '" data-lang="en-US">' + ICON_SPK + '</span>'
            + '<span class="sh-tr-ph"><span class="sh-tr-spk">' + (i === 0 ? '英' : '美') + '</span>/' + esc(p.text) + '/</span>';
        });
      } else {
        html += '<span class="sh-tr-speak" data-word="' + esc(d.word) + '" data-lang="en-US">' + ICON_SPK + '</span>';
      }
      html += '</div><div class="sh-tr-body">';
      html += srcBlock(d.word);
      d.families.forEach(f => {
        if (f.pos) html += '<div class="sh-tr-pos">' + esc(f.pos) + '</div>';
        f.defs.slice(0, 3).forEach(def => {
          const text = typeof def === 'string' ? def : (def.text || '');
          const example = typeof def === 'object' ? (def.example || '') : '';
          html += '<div class="sh-tr-def">' + esc(text) + (example ? '<div class="sh-tr-ex">"' + esc(example) + '"</div>' : '') + '</div>';
        });
      });
      html += '</div><div class="sh-tr-engine">词典</div>';
      return html;
    }
    function renderTranslate(text, from, engine) {
      return TR_HEAD + esc(headWord(text)) + '</span>'
        + '<span class="sh-tr-speak" data-word="' + esc(text) + '"></span></div>'
        + '<div class="sh-tr-body"><div class="sh-tr-trans">' + esc(text) + '</div></div>'
        + '<div class="sh-tr-engine">' + esc(engine) + '</div>';
    }

    function renderTransRich(o) {
      let html = TR_HEAD + esc(headWord(o.src)) + '</span>'
        + '<span class="sh-tr-speak" data-word="' + esc(o.src) + '" data-lang="' + (o.from === 'zh' || detectLang(o.src) === 'zh' ? 'zh-CN' : 'en-US') + '">' + ICON_SPK + '</span>'
        + (o.from ? '<span class="sh-tr-ph"><span class="sh-tr-spk">检测</span>' + esc(o.from) + '</span>' : '')
        + '</div><div class="sh-tr-body">';

      html += srcBlock(o.src);
      if (o.text && o.text.length > 600) {
        html += '<div class="sh-tr-trans-wrap"><div class="sh-tr-trans sh-tr-clamp">' + esc(o.text) + '</div>'
          + '<button type="button" class="sh-tr-more" data-more="' + esc(t('sel.expandTrans')) + '" data-less="' + esc(t('sel.collapseTrans')) + '">' + esc(t('sel.expandTrans')) + '</button></div>';
      } else {
        html += '<div class="sh-tr-trans">' + esc(o.text) + '</div>';
      }
      (o.families || []).forEach(f => {
        html += '<div class="sh-tr-def">';
        if (f.pos) html += '<span class="sh-tr-pos" style="display:inline-block;margin-right:6px">' + esc(f.pos) + '</span>';
        if (f.terms && f.terms.length) html += f.terms.map(t => esc(t)).join('; ');
        if (f.rev && f.rev.length) html += '<span style="opacity:.55;font-size:12px;margin-left:6px">⇄ ' + f.rev.slice(0, 4).map(r => esc(r)).join(' / ') + '</span>';
        html += '</div>';
      });
      if (o.candidates && o.candidates.length) {
        html += '<div style="opacity:.55;font-size:12px;margin-top:6px">其他候选</div>';
        o.candidates.forEach(c => {
          html += '<div class="sh-tr-def">' + esc(c.t)
            + (c.q ? '<span style="opacity:.5;font-size:11px;margin-left:6px">匹配 ' + Math.round(c.q * 100) + '%</span>' : '')
            + (c.by ? '<span style="opacity:.4;font-size:11px;margin-left:6px">' + esc(String(c.by).slice(0, 20)) + '</span>' : '')
            + '</div>';
        });
      }
      html += '</div><div class="sh-tr-engine">' + esc(o.engine || '兜底翻译') + '</div>';
      return html;
    }
    function renderIciba(d, transText, engineName) {
      const lang = d.isZh ? 'zh-CN' : 'en-US';
      let html = TR_HEAD + esc(headWord(d.word)) + '</span>'
        + '<span class="sh-tr-speak" data-word="' + esc(d.word) + '" data-lang="' + lang + '">' + ICON_SPK + '</span>';
      d.phonetics.forEach(p => {
        if (p.text) html += '<span class="sh-tr-ph"><span class="sh-tr-spk">' + esc(p.label) + '</span>/' + esc(p.text) + '/</span>';
        if (p.audio) html += '<span class="sh-tr-speak" data-audio="' + esc(p.audio) + '" data-word="' + esc(d.word) + '" data-lang="' + lang + '">' + ICON_SPK + '</span>';
      });
      html += '</div><div class="sh-tr-body">';
      html += srcBlock(d.word);
      if (d.families.length) {
        d.families.forEach(f => {
          if (f.pos) html += '<div class="sh-tr-pos">' + esc(f.pos) + '</div>';
          if (f.means.length) html += '<div class="sh-tr-def">' + f.means.map(m => esc(m)).join('; ') + '</div>';
        });
      }
      if (d.chineseDefs.length) {
        html += '<div class="sh-tr-defs">';
        d.chineseDefs.forEach((def, i) => { html += '<div class="sh-tr-def"><span class="sh-tr-def-num">' + (i + 1) + '.</span>' + esc(def) + '</div>'; });
        html += '</div>';
      }
      if (d.translateResult && !d.families.length && !d.chineseDefs.length) {
        html += '<div class="sh-tr-trans">' + esc(d.translateResult) + '</div>';
        if (d.translateMsg) html += '<div style="font-size:12px;opacity:.5;text-align:right;margin-top:4px">' + esc(d.translateMsg) + '</div>';
      }
      if (transText && transText.trim() && d.families.length) {
        const icibaMeans = d.families.flatMap(f => f.means).join(' ').toLowerCase();
        if (!icibaMeans.includes(transText.trim().toLowerCase())) html += '<div class="sh-tr-trans-extra">' + esc(transText) + '</div>';
      }
      if (d.suggest.length) {
        html += '<div style="opacity:.6;font-size:12px;margin-top:8px">do you mean?</div>';
        d.suggest.forEach(s => { html += '<span style="color:#1677ff;cursor:pointer;margin-right:8px;font-size:13px" class="sh-tr-suggest">' + esc(s) + '</span>'; });
      }
      html += '</div><div class="sh-tr-engine">iciba 词典' + (transText ? ' · ' + esc(engineName || '') : '') + '</div>';
      return html;
    }
    function renderFull(o) {
      const src = o.src || '';
      const isZh = o.srcLang === 'zh';
      const lang = isZh ? 'zh-CN' : 'en-US';
      let html = TR_HEAD + esc(headWord(src)) + '</span>'
        + '<span class="sh-tr-speak" data-word="' + esc(src) + '" data-lang="' + lang + '">' + ICON_SPK + '</span>';
      if (isZh && o.baiduDict && o.baiduDict.pinyin) html += '<span class="sh-tr-pinyin">' + esc(o.baiduDict.pinyin) + '</span>';
      html += '</div>';
      if (!isZh && o.dict && o.dict.word) html += '<span class="sh-tr-speak" data-word="' + esc(o.dict.word) + '" data-lang="en-US">' + ICON_SPK + '</span>';
      html += '<div class="sh-tr-body">';
      html += srcBlock(src);
      if (o.dict && o.dict.phonetics && o.dict.phonetics.length) {
        html += '<div class="sh-tr-phs">';
        o.dict.phonetics.forEach((p, i) => { html += '<span class="sh-tr-ph"><span class="sh-tr-spk">' + (i === 0 ? '英' : '美') + '</span>/' + esc(p.text) + '/</span>'; });
        html += '</div>';
      }
      if (o.trans) html += '<div class="sh-tr-trans">' + esc(o.trans) + '</div>';
      if (isZh && o.baiduDict && o.baiduDict.en && o.baiduDict.en.length) html += '<div class="sh-tr-en-list">' + o.baiduDict.en.map(t => esc(t)).join('; ') + '</div>';
      if (o.dict && o.dict.families && o.dict.families.length) {
        o.dict.families.forEach(f => {
          if (f.pos) html += '<div class="sh-tr-pos">' + esc(f.pos) + '</div>';
          f.defs.slice(0, 3).forEach(def => {
            const text = typeof def === 'string' ? def : (def.text || '');
            const example = typeof def === 'object' ? (def.example || '') : '';
            html += '<div class="sh-tr-def">' + esc(text) + (example ? '<div class="sh-tr-ex">"' + esc(example) + '"</div>' : '') + '</div>';
          });
        });
      }
      if (isZh && o.baiduDict && o.baiduDict.zh && o.baiduDict.zh.length) {
        html += '<div class="sh-tr-defs">';
        o.baiduDict.zh.forEach((def, i) => { html += '<div class="sh-tr-def"><span class="sh-tr-def-num">' + (i + 1) + '.</span>' + esc(def) + '</div>'; });
        html += '</div>';
      }
      html += '</div><div class="sh-tr-engine">' + esc(o.engineName || '') + ' · 词典</div>';
      return html;
    }
    const ENGINE_NAMES = { iciba: 'iciba 词典', mymemory: 'MyMemory', google: 'Google Translate', deepl: 'DeepL', baidu: '百度翻译', custom: '自定义 API' };
    async function translateWith(text, target) {
      const TR = ssTrans();

      const KNOWN_ENGINES = ['iciba', 'google', 'mymemory', 'deepl', 'baidu', 'custom'];
      if (TR.engine && !KNOWN_ENGINES.includes(TR.engine)) throw new Error('未知翻译引擎：' + TR.engine + '（请到「划词搜索 → 翻译设置」重新选择）');
      if (TR.engine === 'deepl') return await deepLTranslate(text, target, TR.deeplKey);
      if (TR.engine === 'baidu') return await baiduTranslate(text, target, TR.baiduId, TR.baiduKey);
      if (TR.engine === 'custom') return await customTranslate(text, target, TR.customUrl, TR.customKey);

      if (TR.engine === 'mymemory') return await myMemoryTranslate(text, target);
      if (TR.engine === 'google') return await googleTranslate(text, target);

      return await translateRace(text, target);
    }
    function pickMainEngWord(text) {
      if (!text) return '';
      const m = String(text).trim().match(/[a-zA-Z]+(?:['-][a-zA-Z]+)*/);
      return m ? m[0] : '';
    }
    const transCache = new Map();
    function cacheGet(key) { if (!transCache.has(key)) return undefined; const v = transCache.get(key); transCache.delete(key); transCache.set(key, v); return v; }
    function cacheSet(key, val) { if (transCache.has(key)) transCache.delete(key); transCache.set(key, val); if (transCache.size > 80) transCache.delete(transCache.keys().next().value); }
    let transSeq = 0;
    async function doTranslateAndShow(text, rect) {
      const seq = ++transSeq;
      const TR = ssTrans();
      const cacheKey = TR.engine + '|' + text.trim();
      const cached = cacheGet(cacheKey);
      if (cached !== undefined) { showTransPanel(rect, cached); return; }
      showTransPanel(rect, '<div class="sh-tr-loading"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="31 16"/></svg></div>');
      const trimmed = text.trim();
      const srcLang = detectLang(trimmed);
      const isEnWord = /^[a-zA-Z]+(?:['-][a-zA-Z]+)*$/.test(trimmed) && trimmed.length <= 40;
      const isZhWord = srcLang === 'zh' && /^[\u4e00-\u9fff]+$/.test(trimmed) && trimmed.length <= 4;
      const isWord = isEnWord || isZhWord;
      const engineName = ENGINE_NAMES[TR.engine] || TR.engine;
      const isIcibaEngine = TR.engine === 'iciba';
      try {
        const showResult = (html) => { if (seq !== transSeq) return; cacheSet(cacheKey, html); showTransPanel(rect, html); };
      if (isIcibaEngine) {
        let icibaErr = null;
        const icibaRes = await icibaLookup(trimmed).catch(e => { icibaErr = (e && e.message) || '网络错误'; return null; });
        if (icibaRes) { showResult(renderIciba(icibaRes, '', engineName)); return; }
        if (isEnWord) { const dict = await freeDictLookup(trimmed).catch(() => null); if (dict) { showResult(renderDict(dict)); return; } }
        let tgt = 'zh';
        if (TR.forceAutoTarget !== false) { if (srcLang === 'zh') tgt = 'en'; else if (srcLang === 'en') tgt = 'zh'; }
        const r = await translateRace(trimmed, tgt).catch(e => ({ _err: e.message }));
        if (r && !r._err) { showResult(renderTransRich({ src: trimmed, text: r.text, from: r.from, families: r.families || [], candidates: r.candidates || [], engine: '兜底 · Google / MyMemory' })); return; }

        const reason = icibaErr ? ('iciba 请求失败：' + icibaErr) : 'iciba 词典未收录该内容（仅支持单词释义，句子请走翻译引擎）';
        const tip = (!TR.proxyUrl)
          ? '。两条兜底都失败：可在「划词搜索 → 翻译设置」填 CORS 代理前缀，或把引擎改为 DeepL / 百度翻译并填密钥'
          : '';
        showResult('<div class="sh-tr-err">' + esc(reason) + '，兜底翻译也失败：' + esc(r ? r._err : '请检查网络') + esc(tip) + '</div>');
        return;
      }
        if (isWord) {
          const tgt = isZhWord ? 'en' : 'zh';
          let baiduDictErr = null;
          const [icibaRes, transRes] = await Promise.all([
            icibaLookup(trimmed).catch(e => { dbg('[NetClean] 辅助 iciba 查询失败：' + ((e && e.message) || e)); return null; }),
            translateWith(trimmed, tgt).catch(e => ({ _err: e.message }))
          ]);
          const trans = (transRes && !transRes._err) ? transRes : null;
          if (icibaRes) { showResult(renderIciba(icibaRes, trans ? trans.text : '', engineName)); return; }
          if (isEnWord) {
            const dict = trans ? await freeDictLookup(trimmed).catch(() => null) : null;
            if (dict && trans) { showResult(renderFull({ src: trimmed, srcLang: 'en', trans: trans.text, dict, engineName })); return; }
            if (dict) { showResult(renderDict(dict)); return; }
          } else {
            const engWord = trans ? pickMainEngWord(trans.text) : '';
            const dict = engWord ? await freeDictLookup(engWord).catch(() => null) : null;

            const baiduDict = (TR.baiduId && TR.baiduKey) ? await baiduDictLookup(trimmed, TR.baiduId, TR.baiduKey).catch(e => { baiduDictErr = (e && e.message) || '请求失败'; dbg('[NetClean] 百度词典查询失败：' + baiduDictErr); return null; }) : null;
            if (baiduDict || dict) { showResult(renderFull({ src: trimmed, srcLang: 'zh', trans: trans ? trans.text : null, dict: dict, baiduDict: baiduDict, engineName })); return; }
          }
          if (trans) { showResult(renderTranslate(trans.text, trans.from || '', engineName)); return; }
          showResult('<div class="sh-tr-err">翻译失败：' + esc(transRes ? transRes._err : '未知错误') + (baiduDictErr ? '（百度词典：' + esc(baiduDictErr) + '）' : '') + '</div>');
          return;
        }
        let tgt = TR.target || 'zh';
        if (TR.forceAutoTarget !== false) { if (srcLang === 'zh') tgt = 'en'; else if (srcLang === 'en') tgt = 'zh'; }
        const r = await translateWith(text, tgt);

        showResult(renderTransRich({ src: String(text).trim(), text: r.text, from: r.from, families: r.families || [], candidates: r.candidates || [], engine: engineName }));
      } catch (e) {
        if (seq === transSeq) showTransPanel(rect, '<div class="sh-tr-err">翻译失败：' + esc(e.message) + '</div>');
      }
    }

    GM_addStyle(`
:root{--sh-bg-rgb:42,42,46;--sh-text:#fff;--sh-opacity:1;--sh-blur:0px;--sh-hover-rgb:255,255,255;--sh-hover-op:.18;--sh-border:transparent}
#sh-bar{position:absolute;z-index:${NC_Z_TOP};display:flex;gap:6px;padding:8px;background:rgba(var(--sh-bg-rgb),var(--sh-opacity));border:1px solid var(--sh-border);border-radius:14px;box-shadow:0 6px 22px rgba(0,0,0,.22);font-size:13px;opacity:0;transform:translateY(6px) scale(.96);transition:opacity .12s ease,transform .16s cubic-bezier(.25,.8,.25,1);will-change:opacity,transform;-webkit-backdrop-filter:blur(var(--sh-blur));backdrop-filter:blur(var(--sh-blur));color:var(--sh-text)}
#sh-bar.sh-show{opacity:1;transform:translateY(0) scale(1)}
#sh-bar.sh-hide{opacity:0;transform:translateY(4px) scale(.98)}
#sh-trans{position:absolute;z-index:2147483646;min-width:280px;max-width:420px;background:rgba(var(--tr-bg-rgb,var(--sh-bg-rgb)),var(--tr-op,var(--sh-opacity)));border:1px solid var(--tr-border,var(--sh-border));border-radius:14px;box-shadow:0 8px 28px rgba(0,0,0,.25);color:var(--tr-text,var(--sh-text));opacity:0;transform:translateY(6px);transition:opacity .15s,transform .2s cubic-bezier(.25,.8,.25,1);-webkit-backdrop-filter:blur(var(--sh-blur));backdrop-filter:blur(var(--sh-blur));overflow:hidden}
#sh-trans.sh-show{opacity:1;transform:translateY(0)}
.sh-toast{position:fixed;left:50%;bottom:80px;background:rgba(0,0,0,.78);color:#fff;padding:8px 18px;border-radius:20px;z-index:${NC_Z_TOP};font-size:14px;opacity:0;transform:translateX(-50%) translateY(8px);transition:opacity .2s,transform .25s}
.sh-toast.sh-show{opacity:1;transform:translateX(-50%) translateY(0)}
@media (prefers-reduced-motion: reduce){#sh-bar,#sh-trans,.sh-toast{transition:none!important}}
`);

    const SH_INNER_CSS = `
.sh-btn{width:36px;height:36px;display:flex;align-items:center;justify-content:center;color:var(--sh-text);border-radius:10px;cursor:pointer;transition:background .15s,transform .15s}
.sh-btn:hover{background:rgba(var(--sh-hover-rgb),var(--sh-hover-op));transform:translateY(-2px)}
.sh-btn:active{transform:scale(.92)}
.sh-btn svg,.sh-btn img{width:22px;height:22px;pointer-events:none}
.sh-tr-head{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:12px 14px 8px}
.sh-tr-word{font-size:18px;font-weight:700;min-width:0;overflow-wrap:break-word}
.sh-tr-speak{cursor:pointer;opacity:.7;transition:opacity .15s;display:flex;align-items:center}.sh-tr-speak:hover{opacity:1}
.sh-tr-speak svg{width:18px;height:18px}
.sh-tr-ph{font-size:14px;opacity:.7;font-family:Consolas,monospace}
.sh-tr-ph .sh-tr-spk{font-size:11px;opacity:.6;margin-right:2px}
.sh-tr-phs{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:6px}

.sh-tr-body{padding:0 14px 12px;max-height:min(52vh,380px);overflow-y:auto;scrollbar-width:thin;scrollbar-color:rgba(128,128,128,.45) transparent}
.sh-tr-body::-webkit-scrollbar{width:6px}
.sh-tr-body::-webkit-scrollbar-track{background:transparent}
.sh-tr-body::-webkit-scrollbar-thumb{background:rgba(128,128,128,.45);border-radius:3px}
.sh-tr-pos{font-size:12px;font-style:italic;opacity:.6;margin:8px 0 2px;font-weight:600}
.sh-tr-def{font-size:13px;line-height:1.6;padding:2px 0 2px 12px;position:relative;overflow-wrap:break-word}
.sh-tr-def::before{content:'';position:absolute;left:2px;top:9px;width:4px;height:4px;border-radius:50%;background:currentColor;opacity:.4}
.sh-tr-trans-extra{margin-top:8px;padding-top:8px;border-top:1px dashed rgba(128,128,128,.3);font-size:13px;opacity:.85;overflow-wrap:break-word}
.sh-tr-pinyin{font-size:14px;opacity:.75;font-style:italic;font-family:Consolas,monospace}
.sh-tr-en-list{font-size:14px;font-weight:600;line-height:1.5;margin:6px 0 10px;padding:6px 10px;background:rgba(22,119,255,.08);border-radius:6px;border-left:3px solid #1677ff;overflow-wrap:break-word}
.sh-tr-defs{margin-top:6px}
.sh-tr-ex{margin:4px 0 4px 24px;font-size:12px;font-style:italic;opacity:.7;padding-left:8px;border-left:2px solid currentColor;overflow-wrap:break-word}
.sh-tr-def-num{display:inline-block;min-width:18px;height:18px;line-height:18px;text-align:center;font-size:11px;font-weight:600;background:#1677ff;color:#fff;border-radius:9px;margin-right:6px;vertical-align:middle}
.sh-tr-trans{font-size:14px;font-weight:600;margin-top:4px;overflow-wrap:break-word;white-space:pre-wrap;line-height:1.7}
--sh-*）下都可读。 */
.sh-tr-src{margin:2px 0 8px;padding:8px 10px;border:1px solid rgba(128,128,128,.22);border-radius:8px;background:rgba(128,128,128,.07)}
.sh-tr-src-label{font-size:11px;opacity:.55;margin-bottom:4px}
.sh-tr-src-text{font-size:13px;line-height:1.65;opacity:.85;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:break-word;white-space:pre-wrap}
.sh-tr-src.sh-tr-open .sh-tr-src-text{display:block}
.sh-tr-trans-wrap .sh-tr-trans.sh-tr-clamp{display:-webkit-box;-webkit-line-clamp:8;-webkit-box-orient:vertical;overflow:hidden}
.sh-tr-trans-wrap.sh-tr-open .sh-tr-trans.sh-tr-clamp{display:block}
.sh-tr-more{margin-top:6px;padding:2px 10px;font-size:12px;line-height:1.6;color:#1677ff;background:transparent;border:1px solid rgba(22,119,255,.35);border-radius:999px;cursor:pointer}
.sh-tr-more:hover{background:rgba(22,119,255,.08)}
.sh-tr-engine{font-size:11px;opacity:.4;text-align:right;padding:4px 14px}
.sh-tr-loading{padding:20px;text-align:center;opacity:.5;font-size:13px}
.sh-tr-loading svg{width:20px;height:20px;animation:sh-spin 1s linear infinite}
@keyframes sh-spin{to{transform:rotate(360deg)}}
.sh-tr-err{padding:16px 14px;color:#ff6b6b;font-size:13px}`;

    function shMount(host, html) {
      try { const sr = host.attachShadow({ mode: 'open' }); sr.innerHTML = '<style>' + SH_INNER_CSS + '</style>' + html; return sr; }
      catch (e) { host.innerHTML = html; return host; }
    }

    applyTheme();
    try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (ssTheme().mode === 'auto') applyTheme(); }); } catch (_) {}

    function ncSelThemeTimeSync() {
      try {
        if (ssTheme().mode === 'time') {
          ncInterval(function () { try { if (ssTheme().mode === 'time') applyTheme(); } catch (e) {} }, 60000, 'selsearch-time-theme');
        } else {
          ncClearIntervalById('selsearch-time-theme');
        }
      } catch (e) {}
    }

    function isInTextInput(el) {
      if (!el) return false;
      if (el.tagName === 'TEXTAREA') return true;
      if (el.tagName === 'INPUT' && !SKIP_INPUT_TYPES.test((el.type || 'text').toLowerCase())) return true;
      if (el.isContentEditable) return true;
      return false;
    }
    function showBarSafe(text, rect) {
      lastText = text;
      showBar(text, rect);
      barShownAt = Date.now();
      if (ssTrans().auto) doTranslateAndShow(text, rect);
    }
    document.addEventListener('mousedown', e => {
      if (bar && !(e.target.closest && e.target.closest('#sh-bar'))) removeBar();
      if (transPanel && !(e.target.closest && e.target.closest('#sh-trans'))) removeTransPanel();
    }, true);
    document.addEventListener('touchstart', e => {

      if (bar && !(e.target.closest && e.target.closest('#sh-bar'))) removeBar();
      if (transPanel && !(e.target.closest && e.target.closest('#sh-trans'))) removeTransPanel();
    }, { capture: true, passive: true });

    document.addEventListener('pointerdown', e => { if (e.pointerType && e.pointerType !== 'mouse') _ncSelTouching = true; }, true);
    document.addEventListener('pointercancel', e => { if (e.pointerType && e.pointerType !== 'mouse') { _ncSelTouching = false; _ncSelLastTouchEnd = Date.now(); } }, true);
    document.addEventListener('selectionchange', () => {

      if (bar && Date.now() - barShownAt > 300) {
        const info = readSelection(null);
        if (!info || info.text !== lastText) {

          if (info && (_ncSelTouching || Date.now() - _ncSelLastTouchEnd < 400)) {
            placeBar(info.rect);
            if (transPanel) repositionTransPanel(info.rect);
            return;
          }
          removeBar(); removeTransPanel();
        }
      }
    });
    document.addEventListener('mouseup', e => {
      if (e.target.closest && e.target.closest('#sh-bar')) return;
      if (e.target.closest && e.target.closest('#sh-trans')) return;
      if (lastRAF) cancelAnimationFrame(lastRAF);
      lastRAF = requestAnimationFrame(() => {
        lastRAF = 0;
        const info = readSelection(e);
        if (!info) {

          dbg('[NetClean] mouseup: readSelection=null, target=' + (e.target && e.target.tagName) +
              ', ae=' + (document.activeElement && document.activeElement.tagName) +
              ', href=' + (typeof HREF === 'function' ? HREF() : HREF));
          removeBar(); removeTransPanel();
          return;
        }
        const ae = document.activeElement;
        if (isInTextInput(ae) && info.text === lastText) return;
        dbg('[NetClean] mouseup: 显示弹条, text="' + info.text.slice(0, 24) + (info.text.length > 24 ? '…' : '') +
            '" (' + info.text.length + ' chars), ae=' + (ae && ae.tagName));
        showBarSafe(info.text, info.rect);
      });
    }, true);
    document.addEventListener('pointerup', e => {
      if (e.pointerType === 'mouse') {
        const barEl = document.getElementById('sh-bar');
        if (barEl && barEl.contains(e.target)) return;
        const trans = document.getElementById('sh-trans');
        if (trans && trans.contains(e.target)) return;
        const info = readSelection(e);
        if (!info || info.text === lastText) return;
        if (!barEl) showBarSafe(info.text, info.rect);
      } else {

        _ncSelTouching = false; _ncSelLastTouchEnd = Date.now();
        if (e.target.closest && (e.target.closest('#sh-bar') || e.target.closest('#sh-trans'))) return;
        setTimeout(() => {
          const info = readSelection(e);
          if (!info) return;
          if (info.text === lastText && bar) return;
          showBarSafe(info.text, info.rect);
        }, 100);
      }
    }, true);

    document.addEventListener('touchend', e => {
      if (e.target.closest && (e.target.closest('#sh-bar') || e.target.closest('#sh-trans'))) return;
      setTimeout(() => {
        const info = readSelection(e);
        if (!info) return;
        if (info.text === lastText && bar) return;
        showBarSafe(info.text, info.rect);
      }, 120);
    }, true);
    document.addEventListener('keyup', e => {
      if (!(e.shiftKey || e.key === 'Control' || e.key === 'Meta' || e.key === 'A' || e.key.startsWith('Arrow'))) return;
      const info = readSelection(e);
      if (!info) return removeBar();
      const ae = document.activeElement;
      if (isInTextInput(ae) && info.text === lastText) return;
      showBarSafe(info.text, info.rect);
    }, { passive: true });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { removeBar(); removeTransPanel(); } });
    let scrollTimer = 0;
    window.addEventListener('scroll', () => {
      if (!bar && !transPanel) return;
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        const info = readCurrentSelection();
        if (!info) { removeBar(); removeTransPanel(); }
        else { placeBar(info.rect); if (transPanel) repositionTransPanel(info.rect); }
      }, 60);
    }, { passive: true });
    dbg('[NetClean] 划词搜索初始化完成，已挂载 document 全局监听器（mousedown/selectionchange/mouseup/pointerup/touchend/keyup/keydown/scroll）');

    try {
      window.__NC_RESET_SELECTION = function() {
        try { removeBar(); } catch (e) { dbg('[NetClean] reset removeBar 异常', e); }
        try { removeTransPanel(); } catch (e) { dbg('[NetClean] reset removeTransPanel 异常', e); }
        try { lastText = ''; } catch (e) { dbg('[NetClean] reset lastText 异常', e); }
        try { barShownAt = 0; } catch (e) { dbg('[NetClean] reset barShownAt 异常', e); }
        try { if (lastRAF) { cancelAnimationFrame(lastRAF); lastRAF = 0; } } catch (e) { dbg('[NetClean] reset lastRAF 异常', e); }
        dbg('[NetClean] 已重置划词闭包状态（removeBar + removeTransPanel + 清空 lastText/lastRAF/barShownAt）');
        return true;
      };
      dbg('[NetClean] 已暴露 window.__NC_RESET_SELECTION() —— SPA hook 会在 URL 变化时自动调');
    } catch (e) { dbg('[NetClean] 暴露 __NC_RESET_SELECTION 失败', e); }

    try {
      window.__NC_SEL_DEBUG = function() {
        try {
          const sel = window.getSelection ? window.getSelection() : null;
          const ae = document.activeElement;
          const info = readSelection(null);
          const out = {
            ts: new Date().toISOString(),
            href: typeof HREF === 'function' ? HREF() : HREF,
            bar: !!bar,
            lastText: lastText ? lastText.slice(0, 60) : '',
            barShownAtDeltaMs: barShownAt ? (Date.now() - barShownAt) : null,

            sel_rangeCount: sel ? sel.rangeCount : null,
            sel_anchorNode: sel && sel.anchorNode ? (sel.anchorNode.nodeType === 1 ? ('<' + sel.anchorNode.tagName + (sel.anchorNode.id ? '#' + sel.anchorNode.id : '') + '>') : '#text') : null,
            sel_focusNode: sel && sel.focusNode ? (sel.focusNode.nodeType === 1 ? ('<' + sel.focusNode.tagName + (sel.focusNode.id ? '#' + sel.focusNode.id : '') + '>') : '#text') : null,
            sel_collapsed: sel ? sel.isCollapsed : null,
            sel_textLen: sel ? sel.toString().length : 0,
            sel_textPreview: sel ? sel.toString().slice(0, 80) : null,

            ae_tag: ae ? ae.tagName : null,
            ae_id: ae ? ae.id : null,
            ae_class: ae ? (typeof ae.className === 'string' ? ae.className.slice(0, 60) : '') : null,
            ae_isTextInput: ae ? isInTextInput(ae) : null,

            readSelection_result: info,

            bodyHasBar: !!document.getElementById('sh-bar'),
            bodyHasTransPanel: !!document.getElementById('sh-trans'),
            hideRules: document.documentElement.className,

            shMounts: window.__NC_DEBUG ? '?ncdebug 已开启' : '?ncdebug 未开启，建议加 ?ncdebug=1 重测'
          };
          try { console.log('%c[NetClean __NC_SEL_DEBUG]', 'color:#3b82f6;font-weight:bold'); } catch (_) {}
          console.log(JSON.stringify(out, null, 2));
          console.log('[NetClean __NC_SEL_DEBUG] 原始对象:', out);
          return out;
        } catch (err) {
          try { console.error('[NetClean __NC_SEL_DEBUG] 失败:', err && err.message || err); } catch (_) {}
          return null;
        }
      };
      dbg('[NetClean] 已暴露 window.__NC_SEL_DEBUG() —— 在失效的新搜索结果页 Console 直接调用可查看 selection/activeElement/readSelection 实时状态');
    } catch (e) { dbg('[NetClean] 暴露 __NC_SEL_DEBUG 失败', e); }
  }

  function maybeShowOnboarding() {
    const card = document.createElement('div');
    card.id = 'adc-onboard';
    card.className = 'adc-onboard-backdrop';
    card.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,.55);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);z-index:' + NC_Z_TOP + ';display:flex;align-items:center;justify-content:center;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"PingFang SC","Microsoft YaHei",sans-serif;padding:20px;';
    const features = [
      { icon: '🔍', t: '搜索美化', badge: '已开启', d: '百度 / Google / Bing 结果改为卡片式布局，安装即生效（可在「净化增强」页的搜索引擎分区调整）。' },
      { icon: '🛡', t: '净化增强', badge: '按需开启', d: '覆盖百度、Google、B站、YouTube、知乎等 21 个站点广告与推广，可在「净化增强」页逐项开关。' },
      { icon: '🎬', t: '视频下载', badge: '按需开启', d: 'B站画质解锁、YouTube 旋转/翻转、好看视频暂停广告屏蔽等，可在「视频下载」页配置下载站点。' },
      { icon: '🔑', t: '验证码识别', badge: '可选', d: '独立可选模块，默认关闭；可在「验证码识别」页开启并按站点触发。' },
      { icon: '⚡', t: '性能与高级', badge: '按需开启', d: '默认仅美化开启；其余功能默认关闭，可在「性能与高级」页按域名精细控制。' }
    ];
    card.innerHTML = `
      <div class="adc-onboard-card" role="dialog" aria-modal="true">
        <div class="adc-onboard-header">
          <div class="adc-onboard-brand">
            <div class="adc-onboard-logo">🛡</div>
            <div>
              <div class="adc-onboard-title">欢迎使用 全网净化大师 NetClean</div>
              <div class="adc-onboard-subtitle">智能过滤 · 搜索美化 · 安全省流</div>
            </div>
          </div>
          <span class="adc-onboard-ver">v${VERSION}</span>
        </div>
        <div class="adc-onboard-body">
          <p class="adc-onboard-intro">为兼顾性能与隐私，安装后仅「搜索美化」默认开启，其余功能请按需打开。下面是核心能力一览：</p>
          <div class="adc-onboard-features">
            ${features.map(f => `
              <div class="adc-onboard-feature">
                <div class="adc-onboard-feature-icon">${f.icon}</div>
                <div class="adc-onboard-feature-main">
                  <div class="adc-onboard-feature-title">${f.t}<span class="adc-onboard-feature-badge ${f.badge === '已开启' ? 'on' : ''}">${f.badge}</span></div>
                  <div class="adc-onboard-feature-desc">${f.d}</div>
                </div>
              </div>
            `).join('')}
          </div>
          <div class="adc-onboard-disclaimer">
            <div class="adc-onboard-disclaimer-title">${t('legal.readTitle')}</div>
            <ul class="adc-onboard-disclaimer-list">
              <li>本脚本是<strong>在你本地浏览器内运行的浏览增强工具</strong>，所有功能均在你的设备上执行，不收集你的浏览内容。</li>
              <li><strong>广告 / 弹窗过滤</strong>会改变部分网站的展示与营收模式，请知悉并自行评估对网站的影响。</li>
              <li><strong>视频下载</strong>通过跳转至你选择的第三方站点实现，相关下载行为须遵守该站点与内容方的服务条款与版权规定。</li>
              <li><strong>验证码识别</strong>为独立可选模块、默认关闭；开启后自动识别可能<strong>违反部分网站的服务条款</strong>，由此产生的账号限制等后果由你自行承担。</li>
              <li><strong>配置同步（WebDAV）</strong>的服务器与密码仅保存在你本地，上传前以 XOR 方式加密，不会回传作者服务器。</li>
              <li>使用本脚本即表示你已了解上述风险，并承诺遵守所在地法律法规与目标网站规定；作者不对任何使用后果承担责任。</li>
            </ul>
          </div>
        </div>
        <div class="adc-onboard-footer">
          <label class="adc-onboard-ack"><input type="checkbox" id="adc-ob-ack"> <span>${t('legal.ack')}</span></label>
          <button id="adc-ob-cancel" class="adc-onboard-btn adc-onboard-btn-text" type="button" title="本次不启用，刷新后脚本会再次询问">暂不使用</button>
          <button id="adc-ob-min" class="adc-onboard-btn adc-onboard-btn-secondary" type="button" data-label="同意并仅保持极简" disabled>同意并仅保持极简</button>
          <button id="adc-ob-rec" class="adc-onboard-btn adc-onboard-btn-primary" type="button" data-label="同意并开始常用过滤" disabled>同意并开始常用过滤</button>
        </div>
      </div>
      <style>
        .adc-onboard-backdrop * { box-sizing:border-box; }
        
        .adc-onboard-card { width:600px; max-width:100%; max-height:calc(100vh - 40px); background:rgba(255,255,255,.66); backdrop-filter:blur(28px) saturate(1.7); -webkit-backdrop-filter:blur(28px) saturate(1.7); border:1px solid rgba(255,255,255,.55); border-radius:24px; box-shadow:0 32px 100px rgba(0,0,0,.35), 0 0 0 1px rgba(255,255,255,.1); overflow:hidden; display:flex; flex-direction:column; animation:adcOnboardIn .35s cubic-bezier(.34,1.56,.64,1); }
        @keyframes adcOnboardIn { from { opacity:0; transform:translateY(20px) scale(.96); } to { opacity:1; transform:translateY(0) scale(1); } }
        .adc-onboard-header { padding:26px 30px 18px; background:linear-gradient(135deg,rgba(240,249,255,.55) 0%,rgba(224,242,254,.45) 100%); border-bottom:1px solid rgba(15,23,42,.08); display:flex; align-items:center; justify-content:space-between; gap:12px; }
        .adc-onboard-brand { display:flex; align-items:center; gap:14px; }
        .adc-onboard-logo { width:48px; height:48px; border-radius:14px; background:linear-gradient(135deg,#1677ff,#38bdf8); display:flex; align-items:center; justify-content:center; font-size:26px; box-shadow:0 8px 20px rgba(22,119,255,.25); }
        .adc-onboard-title { font-size:22px; font-weight:800; color:#0f172a; letter-spacing:-.3px; line-height:1.2; }
        .adc-onboard-subtitle { font-size:12px; color:#64748b; margin-top:4px; }
        .adc-onboard-ver { font-size:12px; font-weight:600; color:#0d9488; background:#ccfbf1; padding:5px 12px; border-radius:20px; border:1px solid #99f6e4; flex-shrink:0; }
        .adc-onboard-body { padding:22px 30px; overflow-y:auto; flex:1; }
        .adc-onboard-intro { font-size:14px; color:#64748b; line-height:1.7; margin-bottom:20px; padding:12px 16px; background:rgba(255,255,255,.4); border-radius:12px; border:1px solid rgba(255,255,255,.5); }
        .adc-onboard-features { display:grid; grid-template-columns:repeat(2, 1fr); gap:14px; }
        .adc-onboard-feature { display:flex; gap:12px; padding:16px; background:rgba(255,255,255,.35); border-radius:16px; border:1px solid rgba(255,255,255,.5); transition:transform .2s, box-shadow .2s, border-color .2s, background .2s; }
        .adc-onboard-feature:hover { transform:translateY(-2px); box-shadow:0 8px 24px rgba(15,23,42,.08); border-color:#bfdbfe; background:rgba(255,255,255,.6); }
        .adc-onboard-feature-icon { width:38px; height:38px; flex-shrink:0; border-radius:10px; background:rgba(255,255,255,.55); display:flex; align-items:center; justify-content:center; font-size:20px; box-shadow:0 2px 8px rgba(0,0,0,.06); }
        .adc-onboard-feature-main { min-width:0; flex:1; }
        .adc-onboard-feature-title { font-size:14px; font-weight:700; color:#0f172a; line-height:1.3; display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
        .adc-onboard-feature-badge { font-size:11px; font-weight:600; padding:2px 8px; border-radius:10px; background:#e2e8f0; color:#64748b; }
        .adc-onboard-feature-badge.on { background:#dcfce7; color:#16a34a; }
        .adc-onboard-feature-desc { font-size:12px; color:#64748b; line-height:1.6; margin-top:5px; }
        .adc-onboard-disclaimer { margin-top:20px; padding:16px 18px; background:rgba(255,251,235,.6); border:1px solid #fde68a; border-radius:14px; }
        .adc-onboard-disclaimer-title { font-size:13px; font-weight:700; color:#b45309; margin-bottom:10px; }
        .adc-onboard-disclaimer-list { margin:0; padding-left:18px; }
        .adc-onboard-disclaimer-list li { font-size:12px; color:#78350f; line-height:1.7; margin-bottom:6px; }
        .adc-onboard-disclaimer-list li:last-child { margin-bottom:0; }
        .adc-onboard-disclaimer-list strong { color:#92400e; }
        .adc-onboard-btn-text { background:transparent; color:#94a3b8; border-color:transparent; }
        .adc-onboard-btn-text:hover { color:#64748b; background:transparent; }
        .adc-onboard-btn:disabled { opacity:.6; cursor:not-allowed; transform:none !important; box-shadow:none; }
        
        .adc-onboard-ack { display:flex; align-items:flex-start; gap:8px; flex:1 1 100%; font-size:12.5px; color:#475569; line-height:1.6; cursor:pointer; margin-bottom:2px; }
        .adc-onboard-ack input { margin-top:2px; accent-color:#1677ff; width:15px; height:15px; flex:none; cursor:pointer; }
        .adc-onboard-footer { padding:18px 30px 24px; border-top:1px solid rgba(15,23,42,.08); display:flex; flex-wrap:wrap; justify-content:flex-end; gap:12px; background:rgba(255,255,255,.14); }
        .adc-onboard-btn { padding:11px 22px; border-radius:10px; font-size:14px; font-weight:600; cursor:pointer; transition:all .2s; border:1px solid transparent; outline:none; }
        .adc-onboard-btn-secondary { background:rgba(255,255,255,.5); color:#475569; border-color:rgba(255,255,255,.62); }
        .adc-onboard-btn-secondary:hover { background:rgba(255,255,255,.65); border-color:#cbd5e1; color:#0f172a; }
        .adc-onboard-btn-primary { background:linear-gradient(135deg,#1677ff,#0ea5e9); color:#fff; box-shadow:0 4px 16px rgba(22,119,255,.25); }
        .adc-onboard-btn-primary:hover { transform:translateY(-1px); box-shadow:0 6px 20px rgba(22,119,255,.35); }
        @media (max-width:560px) {
          .adc-onboard-card { border-radius:18px; }
          .adc-onboard-header { padding:20px 22px 16px; }
          .adc-onboard-body { padding:18px 22px; }
          .adc-onboard-footer { padding:16px 22px 20px; flex-direction:column; }
          .adc-onboard-btn { width:100%; }
          .adc-onboard-features { grid-template-columns:1fr; }
          .adc-onboard-title { font-size:20px; }
          @media (prefers-reduced-motion: reduce){ .adc-onboard-feature, .adc-onboard-btn, .adc-onboard-card, .adc-onboard-backdrop{transition:none!important;animation:none!important} .adc-onboard-feature:hover{transform:none} }
        }
        
        html.nc-ui-dark .adc-onboard-card{background:rgba(22,24,34,.78);border-color:rgba(120,170,225,.2);color:#dbe7f5}
        html.nc-ui-dark .adc-onboard-header{background:linear-gradient(135deg,rgba(96,165,250,.16),rgba(59,130,246,.06));border-bottom-color:rgba(140,175,215,.18)}
        html.nc-ui-dark .adc-onboard-title{color:#eaf2ff}
        html.nc-ui-dark .adc-onboard-subtitle{color:#a2b6cc}
        html.nc-ui-dark .adc-onboard-intro{background:rgba(255,255,255,.06);border-color:rgba(140,175,215,.16);color:#c2d4e8}
        html.nc-ui-dark .adc-onboard-feature{background:rgba(255,255,255,.06);border-color:rgba(140,175,215,.16)}
        html.nc-ui-dark .adc-onboard-feature:hover{background:rgba(96,165,250,.12);border-color:rgba(96,165,250,.45)}
        html.nc-ui-dark .adc-onboard-feature-icon{background:rgba(255,255,255,.08)}
        html.nc-ui-dark .adc-onboard-feature-title{color:#eaf2ff}
        html.nc-ui-dark .adc-onboard-feature-desc{color:#a2b6cc}
        html.nc-ui-dark .adc-onboard-disclaimer{background:rgba(250,204,21,.08);border-color:rgba(250,204,21,.3)}
        html.nc-ui-dark .adc-onboard-disclaimer-title{color:#fbbf24}
        html.nc-ui-dark .adc-onboard-disclaimer-list li{color:#fde68a}
        html.nc-ui-dark .adc-onboard-disclaimer-list strong{color:#fcd34d}
        html.nc-ui-dark .adc-onboard-footer{background:rgba(255,255,255,.04);border-top-color:rgba(140,175,215,.18)}
        html.nc-ui-dark .adc-onboard-ack{color:#c2d4e8}
        html.nc-ui-dark .adc-onboard-btn-secondary{background:rgba(255,255,255,.07);border-color:rgba(120,170,225,.26);color:#bcd2ec}
        html.nc-ui-dark .adc-onboard-btn-secondary:hover{background:rgba(255,255,255,.14);color:#eaf2ff}
        html.nc-ui-dark .adc-onboard-btn-text{color:#8298b0}
        html.nc-ui-dark .adc-onboard-btn-text:hover{color:#c2d4e8}
      </style>
    `;

    try { ncSyncUiDarkClass(); } catch (e) {}
    (document.body || document.documentElement).appendChild(card);
    const enableRecommended = () => {
      const cfg = getConfig(); const b = cfg.baidu;
      ['kgbaidued','kggoogleed','kgbinged','kgyoued','kgbilied','kgzhihued','kgdoubaned','kgweiboed','kgweixined','csdnAd','csdnLink'].forEach(k => { if (k in b) b[k] = true; });
      setConfig(cfg);
    };

    const acceptAndBoot = () => {
      GM_setValue('adc_legal_accepted', '1');

      try { GM_setValue('legalAcceptedHash', LEGAL_HASH); } catch (e) { dbg('[NetClean] 记录使用条款同意状态失败（下次进入会重复征询）', e); }
      card.remove();
      bootCore();
    };
    const skipBtn = card.querySelector('#adc-ob-cancel');
    const minBtn = card.querySelector('#adc-ob-min');
    const recBtn = card.querySelector('#adc-ob-rec');

    const dismissForSession = (notifyUser) => {
      card.remove();
      try { sessionStorage.setItem('adc_legal_skipped', VERSION); } catch (e) {}
      if (LEGAL_ACCEPTED) {
        try { GM_setValue('legalAcceptedHash', LEGAL_HASH); } catch (e) { dbg('[NetClean] 记录使用条款同意状态失败（下次进入会重复征询）', e); }
      }
      if (notifyUser) zkToast(t('toast.notAccepted'), { type: 'warn', dur: 4200 });
    };
    skipBtn.onclick = () => dismissForSession(true);
    minBtn.onclick = () => { acceptAndBoot(); };
    recBtn.onclick = () => { enableRecommended(); acceptAndBoot(); };

    card.addEventListener('click', e => { if (e.target === card) dismissForSession(true); });

    const ackBox = card.querySelector('#adc-ob-ack');
    const syncAgreeState = () => { const on = !!(ackBox && ackBox.checked); minBtn.disabled = !on; recBtn.disabled = !on; };
    if (ackBox) ackBox.addEventListener('change', syncAgreeState);
    syncAgreeState();
  }

  function mountMobileFloatEntry() {
    try {
      if (typeof sessionStorage !== 'undefined') {

        try {
          var _nav = window.performance && window.performance.getEntriesByType && window.performance.getEntriesByType('navigation')[0];
          if (_nav && _nav.type === 'reload') sessionStorage.removeItem('nc_float_entry_hidden');
        } catch (e) {}
        if (sessionStorage.getItem('nc_float_entry_hidden') === '1') return;
      }
    } catch (e) {}
    if (document.getElementById('zk-float-entry')) return;
    var btn = document.createElement('div');
    btn.id = 'zk-float-entry';
    btn.textContent = '⚙️';
    btn.title = t('floatEntry.title');
    btn.setAttribute('tabindex', '0');
    btn.setAttribute('role', 'button');
    btn.setAttribute('aria-label', t('floatEntry.title'));
    btn.style.cssText = 'position:fixed;right:calc(12px + env(safe-area-inset-right));bottom:calc(200px + env(safe-area-inset-bottom));width:44px;height:44px;border-radius:50%;background:linear-gradient(135deg,#1677ff,#38bdf8);color:#fff;font-size:20px;line-height:44px;text-align:center;cursor:pointer;z-index:2147483646;box-shadow:0 6px 20px rgba(22,119,255,.35);user-select:none;touch-action:none;';
    try {
      var pos = GM_getValue('nc_float_entry_pos');
      if (pos && typeof pos === 'object' && pos.right != null && pos.bottom != null) {
        btn.style.right = pos.right + 'px';
        btn.style.bottom = pos.bottom + 'px';
      }
    } catch (e) {}
    var longPressed = false;

    ncMakeDraggable(btn, 'nc_float_entry_pos', function () {
      longPressed = true;
      openFloatEntryMenu();
    });
    btn.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); btn.click(); }
    });
    btn.onclick = function () {
      if (btn._dragged) { btn._dragged = false; return; }
      if (longPressed) { longPressed = false; return; }

      var m = document.getElementById('zk-float-entry-menu');
      if (m) { m.remove(); return; }
      try { openSettings(); } catch (e) {}
    };
    function openFloatEntryMenu() {
      var old = document.getElementById('zk-float-entry-menu');
      if (old) old.remove();
      var rect = btn.getBoundingClientRect();
      var menu = document.createElement('div');
      menu.id = 'zk-float-entry-menu';
      menu.style.cssText = 'position:fixed;right:' + Math.max(8, window.innerWidth - rect.left - 8) + 'px;bottom:' + Math.max(8, window.innerHeight - rect.top - 8) + 'px;width:168px;background:#fff;border:1px solid rgba(15,23,42,.06);border-radius:14px;z-index:2147483647;box-shadow:0 12px 36px rgba(15,23,42,.16);font-family:"Microsoft YaHei";font-size:13px;overflow:hidden;';
      menu.innerHTML = '<div style="padding:9px 12px;cursor:pointer;color:#c33;" data-act="hide">🙈 隐藏浮钮（刷新恢复）</div>';
      (document.body || document.documentElement).appendChild(menu);
      var closeMenu = function () {
        try { document.removeEventListener('click', onDocClick, true); } catch (e) {}
        if (menu.parentNode) menu.remove();
      };
      var onDocClick = function (e2) {
        var p = e2.composedPath && e2.composedPath();

        if (!p || (p.indexOf(menu) < 0 && p.indexOf(btn) < 0)) closeMenu();
      };
      menu.querySelector('[data-act="hide"]').onclick = function () {
        closeMenu();
        btn.remove();
        try { sessionStorage.setItem('nc_float_entry_hidden', '1'); } catch (e) {}
        try { zkToast(t('floatEntry.hidden'), { type: 'ok', dur: 3000 }); } catch (e) {}
      };
      setTimeout(function () {
        if (!document.body.contains(menu)) return;
        document.addEventListener('click', onDocClick, true);
      }, 0);
    }
    (document.body || document.documentElement).appendChild(btn);
  }

  function bootCore() {

    if (window.__NC_BOOTED) { if (window.__NC_DEBUG) try { console.log('[NetClean] bootCore 已启动过，跳过重复调用'); } catch (e) {} return; }
    window.__NC_BOOTED = true;
    if (window.__NC_DEBUG) try { console.log('[NetClean] bootCore 启动，版本 v' + VERSION + '，host=' + HOST); } catch (e) {}

    try {
      injectCSS();
      updateBaiduHotClass();
    } catch (e) { console.error('[NetClean] 阶段 1 CSS 注入失败', e); }

    try { initRequestInterceptor(); } catch(e) { console.error('[NetClean] 阶段 2 网络拦截初始化失败', e); }

    try { installBilibiliPageHooks(); } catch (e) { console.error('[NetClean] 阶段 2b B站页面 hook 注入失败', e); }

    onDomReady(() => {
      [['暗黑模式', applyDarkMode], ['护眼模式', applyEyeCare], ['干净复制', initCleanCopy], ['倍速控制', initVideoSpeedControl], ['验证码识别', initCaptcha], ['划词搜索', initSelectionSearch], ['拦截角标', ncUpdateAdBadge]].forEach(function(pair) {
        try {
          const r = pair[1]();
          dbg('[NetClean] 模块初始化成功：' + pair[0]);
        } catch (e) {
          console.error('[NetClean] 初始化失败：' + pair[0], e);

          if (pair[0] === '划词搜索') {
            try { console.error('[NetClean] 划词初始化失败时的 URL:', HREF(), 'host:', HOST, 'selectionSearch 配置:', getScriptCfg().selectionSearch); } catch (x) {}
          }
        }
      });

      try {
        const onSpaUrlChange = () => {
          dbg('[NetClean] SPA URL 变化检测：', HREF(), '（host=' + HOST + '）');

          try {
            if (typeof window.__NC_RESET_SELECTION === 'function') {
              window.__NC_RESET_SELECTION();
            } else {
              dbg('[NetClean] SPA 切到失效搜索结果页：window.__NC_RESET_SELECTION 未暴露（划词模块未启用或初始化失败）');
            }
          } catch (e) { dbg('[NetClean] SPA 后 resetSelection 失败', e); }
          try { scheduleProcess(); } catch (e) { dbg('[NetClean] SPA 后 scheduleProcess 失败', e); }
        };
        window.addEventListener('popstate', onSpaUrlChange);

        if (!history.replaceState._ncPatched) {
          const origReplace = history.replaceState;
          history.replaceState = function() {
            const r = origReplace.apply(this, arguments);
            try { onSpaUrlChange(); } catch (e) { dbg('[NetClean] replaceState 后 SPA 处理失败', e); }
            return r;
          };
          history.replaceState._ncPatched = true;
        }
        if (!history.pushState._ncPatched) {
          const origPush = history.pushState;
          history.pushState = function() {
            const r = origPush.apply(this, arguments);
            try { onSpaUrlChange(); } catch (e) { dbg('[NetClean] pushState 后 SPA 处理失败', e); }
            return r;
          };
          history.pushState._ncPatched = true;
        }
      } catch (e) { console.error('[NetClean] 阶段 3 SPA 监听注册失败', e); }
    });

    try {
      const SITE_HANDLERS = [
        { fn: processBaidu,            hosts: ['baidu.com'] },
        { fn: processGoogle,           hosts: ['google.com'] },
        { fn: processBing,             hosts: ['bing.com'] },
        { fn: process360,              hosts: ['so.com'] },
        { fn: processZhihu,            hosts: ['zhihu.com'] },
        { fn: processBilibili,         hosts: ['bilibili.com'] },
        { fn: processDouban,           hosts: ['douban.com'] },
        { fn: processWeibo,            hosts: ['weibo.com', 'weibo.cn'] },
        { fn: processYoutube,          hosts: ['youtube.com'] },
        { fn: initYoutubeRotate,       hosts: ['youtube.com'] },
        { fn: processTwitter,          hosts: ['twitter.com', 'x.com'] },
        { fn: processCSDN,             hosts: ['csdn.net'] },
        { fn: processLinuxDo,          hosts: ['linux.do'] },
        { fn: processWeixin,           hosts: ['weixin.qq.com'] },
        { fn: processYouku,            hosts: ['youku.com'] },
        { fn: processTencentVideo,     hosts: ['v.qq.com'] },
        { fn: processOther },
        { fn: processAutoUnfold },
        { fn: processLinkBypass },
        { fn: processVideoDownloader },
        { fn: process52pojie },
        { fn: initHaokanPauseAd,       hosts: ['haokan.baidu.com'] },
        { fn: processYandex,           hosts: ['yandex.com'] },
        { fn: processXHS,              hosts: ['xiaohongshu.com'] },
        { fn: processJuejin,           hosts: ['juejin.cn'] },
        { fn: processSegmentfault,     hosts: ['segmentfault.com'] },
        { fn: passiveAdBlock }
      ];
      SITE_HANDLERS.forEach(function (h) { registerHandler(h.fn, h.hosts || null); });
    } catch (e) { console.error('[NetClean] 阶段 4 处理器注册失败', e); }

    try { startObserver(); } catch (e) { console.error('[NetClean] 阶段 5 DOM 监听引擎启动失败', e); }

    try {
      document.addEventListener('keydown', e => {
        if (e.key !== 'Escape') return;

        if (document.getElementById('zk-dlg') || document.getElementById('zk-bk-mgr') || document.getElementById('nc-modal') || document.getElementById('zk-cfg-hist')) return;
        const p = document.getElementById('zk-set-cleaner-settings');
        if (p) { if (typeof p._close === 'function') p._close(); else p.remove(); return; }
        const ob = document.getElementById('adc-onboard');
        if (ob) ob.remove();
      });
    } catch (e) { console.error('[NetClean] 阶段 6b Esc 监听注册失败', e); }

    try {
      window.addEventListener('error', e => { if (window.__NC_DEBUG) try { console.error('[NetClean] 未捕获错误：', e.error || e.message, e.filename + ':' + e.lineno); } catch (x) {} });
      window.addEventListener('unhandledrejection', e => { if (window.__NC_DEBUG) try { console.error('[NetClean] 未处理的 Promise 拒绝：', e.reason); } catch (x) {} });
    } catch (e) { console.error('[NetClean] 阶段 6d 全局错误监听失败', e); }

    try {
      setTimeout(() => {
        if (inHost('baidu.com') && !IS_MOBILE && getScriptCfg().baidumenu) {
          const settingIcon = document.querySelector('span[name="tj_settingicon"]');
          if (settingIcon && !document.getElementById('zk-top-gobtn')) {
            const a = document.createElement('a');
            a.className = 's-top-right-text c-font-normal c-color-t s-top-right-new';
            a.id = 'zk-top-gobtn';
            a.style.cssText = 'position:relative;overflow:visible;cursor:pointer';
            a.textContent = '⚙️ 控制面板';
            a.addEventListener('click', () => openSettings());
            settingIcon.insertAdjacentElement('afterend', a);
          }
        }
      }, 1000);
    } catch (e) { console.error('[NetClean] 百度顶部入口注册失败', e); }

    try {
      if (IS_MOBILE) mountMobileFloatEntry();
    } catch (e) { console.error('[NetClean] 移动端浮钮挂载失败', e); }

    try {
      if (GM_getValue('adc_version') !== VERSION) {
        GM_setValue('adc_version', VERSION);
        setTimeout(() => {
          zkToast(t('toast.updated', { ver: VERSION }), { type: 'ok', dur: 3800 });
        }, 2000);
      }
    } catch (e) { console.error('[NetClean] 更新提示失败', e); }
  }

  if (NC_EARLY_EXIT_HIT) {
    if (window.__NC_DEBUG) try { console.log('[NetClean] 命中早退闸（' + (NC_EARLY_EXIT && NC_EARLY_EXIT.gate) + '），跳过 bootCore'); } catch (e) {}
    return;
  }

  const LEGAL_ACCEPTED = GM_getValue('adc_legal_accepted', false) || GM_getValue('adc_onboarded', false);

  const LEGAL_ACCEPTED_HASH = GM_getValue('legalAcceptedHash', '');
  const LEGAL_NEEDS_RENOTIFY = LEGAL_ACCEPTED && !!LEGAL_ACCEPTED_HASH && LEGAL_ACCEPTED_HASH !== LEGAL_HASH;
  const LEGAL_SKIPPED_THIS_SESSION = (() => { try { return sessionStorage.getItem('adc_legal_skipped') === VERSION; } catch (e) { return false; } })();
  if (LEGAL_ACCEPTED && !LEGAL_NEEDS_RENOTIFY) {
    try { bootCore(); } catch (e) { console.error('[NetClean] bootCore 启动失败，脚本可能部分失效', e); }
  } else if (LEGAL_NEEDS_RENOTIFY && LEGAL_SKIPPED_THIS_SESSION) {

    try { bootCore(); } catch (e) { console.error('[NetClean] bootCore 启动失败，脚本可能部分失效', e); }
  } else {
    onDomReady(maybeShowOnboarding);
  }

})();
